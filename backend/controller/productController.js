


const { sendFields, sendAlreadyExist, sendCreate, sendError, sendSuccess, sendNotFound, sendDelete, sendUpdate } = require('../helper/helperfun');
const productRouter = require('../router/productRouter')
const productModel = require('../models/productModel')
const fs = require("fs");
const { match } = require('assert');
const categorymodel = require('../models/categorymodel');
const brandModel = require('../models/brandModel');
const colorModel = require('../models/colorModel');
const { default: mongoose } = require('mongoose');
// const sweetalert = require("sweetalert2")

const create = async (req, res) => {
    console.log(req.body)
    try {
        let { name, slug, shortDescription, longDescription, originalPrice, discountPrice, categoryId, finalPrice, brandId } = req.body;
        let colorIds = req.body.colorIds || req.body["colorIds[]"];
        // console.log(name,slug,categoryId)




        let productImg = req.files?.thumbnail;

        // console.log(productImg)
        if (!name || !slug || !productImg || !shortDescription || !longDescription || !originalPrice || !discountPrice || !finalPrice || !brandId || !colorIds || !categoryId) {
            return sendFields(res);
        }
        const isExist = await productModel.findOne({ name });
        if (isExist) {
            return sendAlreadyExist(res);
        }

        function productImage(img) {
            return `${Date.now()}${Math.floor(Math.random() * 1000)} ` + img.name


        }
        const image = productImage(productImg)
        // console.log(image)

        const destination = './public/productImg/' + image
        // console.log(destination)
        productImg.mv(
            destination,
            async (err) => {
                if (err) {
                    // console.log(err)
                    return sendError(res, "dont allow")
                }
                // console.log("ldfdp")
                try {
                    let product = await productModel.create({
                        name,
                        slug,
                        thumbnail: image,
                        shortDescription,
                        longDescription,
                        originalPrice,
                        discountPrice,
                        categoryId,
                        finalPrice,
                        brandId,
                        colorIds: JSON.parse(colorIds)
                        // colorIds: Array.isArray(colorIds) ? colorIds : [colorIds]
                    })
                    // console.log(category)
                    return sendCreate(res, "Product created successfuly", product)

                } catch (error) {
                    console.log("DB ERROR:", error); // 🔥 MUST ADD
                    return sendError(res, "db error");
                }
            }
        )
    } catch (error) {
        return sendError(res, "failed")

    }
}
// for get api
const get = async (req, res) => {
    // res.send("appi hi")
    try {
        const query = req.query
        const limit = parseInt(query.limit) || 10
        const page = query.page || 1
        const skip = parseInt(( page - 1)*limit)
        const dynamicFilter = {}
        if (query.status) dynamicFilter.status = query.status === "true";
        if(query.is_best) dynamicFilter.is_best = query.is_best === "true"
        if (query.stock) dynamicFilter.stock = query.stock === "true";
        if (query.id) dynamicFilter._id = query.id;
        if(query.min || query.max){
            dynamicFilter.finalPrice = {}
            if(query.min){
                dynamicFilter.finalPrice.$gte = Number(query.min)
            }
            if(query.max){
                dynamicFilter.finalPrice.$lte = Number(query.max)
            }
        }
        // console.log(query.category_slug,"slug")
        if(query.category_slug){
            const category = await categorymodel.findOne({slug: query.category_slug});
            console.log(category,"slugcat")
            if(category){
                            dynamicFilter.categoryId = category._id

            }
        }
        if(query.brand_slug){
            const brand = await brandModel.findOne({slug: query.brand_slug});
            dynamicFilter.brandId = brand._id
        }
        if(query.color_id){
            const color = await colorModel.findOne({_id: query.color_id});
            const colorIds = Array.isArray(query.color_id) ? query.color_id : [query.color_id]
            
                dynamicFilter.colorIds = {
                    $in:colorIds.map((id)=>{
                        return new mongoose.Types.ObjectId(id)

                    })
                }
            
        }

        console.log(dynamicFilter,"dynamic filter")
        const [total, product] = await Promise.all([
            await productModel.countDocuments(dynamicFilter),

            await productModel.find(dynamicFilter).limit(limit).populate([{
                select: "name _id slug",
                path: "categoryId"
            },
            {
                select: "name _id slug",
                path: "brandId"
            },
            {
                select: "name _id colorCode slug",
                path: "colorIds"
            }
            ])


        ])

        return sendSuccess(res, "Product found", product, {

            total, 
            limit,
            page: Math.ceil( total / limit)
        })

    } catch (error) {
        console.log(error);
        return sendError(res)

    }
}
// // update status api
// const update = async (req, res) => {
//     try {
//         const _id = req.params
//         // console.log(_id)

//         const { field } = req.body
//         const allowFields = ["status", "is_home", "is_top", "is_best"]
//         if (!allowFields.includes(field)) {
//             return res.json({
//                 msg: "Invalid Field",
//                 success: false
//             })
//         }

//         const brand = await brandModel.findById(_id);
//         // console.log(brand);
//         if (!brand)
//             return sendNotFound(res);
//         const brandUpdate = await brandModel.findByIdAndUpdate(_id, { [field]: !brand[field] },
//             { new: true }
//         )
//         return sendUpdate(res, "Udate succesfully", brandUpdate);


//     } catch (error) {
//         return sendError(res, error)

//     }
// }

// // // delete api
const deleteProduct = async (req, res) => {
    try {
        const { _id } = req.params

        // console.log(_id)
        const product = await productModel.findById(_id);
        if(!product){
            return sendNotFound(res, "product not found")
        }
        // console.log(category.image)

        // confirmation alert



        const deleteProduct = await productModel.findByIdAndDelete(_id);

        if (!deleteProduct) {
            return sendNotFound(res)
        }
        const imagePath = `./public/productImg/` + product.image;
        fs.unlink(imagePath,(err)=>{
            if(err){
                console.log(err,"img dont delete")
            }
            else{
                console.log("image deleted succesfully")
            }
        })
        return sendDelete(res, "Data Deleted Successully", deleteProduct)


    } catch (error) {
        return sendError(res)
        console.log(error)

    }
}

// // // edit api for found old data in form
const editData = async (req, res) => {
    const { id } = req.params
    // console.log(id)
    try {
        const editData = await productModel.findById(id);
        if (!editData) {
            return sendNotFound(res)
        }
        return sendSuccess(res, "Data Found Successfully", editData)


    } catch (error) {
        console.log(error)
        return sendError(res)
    }
}

// // // edit data api
const updateData = async (req, res) => {
    try {
        const { id } = req.params
        const { name, slug } = req.body
        let updateObj = {
            name,
            slug
        }
        const oldProduct = await productModel.findById(id)
        if (req.files && req.files.thumbnail) {
            const fs = require('fs')
            console.log(req.files)
            const productImage = req.files.thumbnail
            if (oldProduct && oldProduct.thumbnail) {
                const oldPath = './public/productImg/' + oldProduct.thumbnail
                if (fs.existsSync(oldPath)) {
                    fs.unlinkSync(oldPath)
                }
            }
            function isImage(img) {
                return `${Date.now()} ${Math.floor(Math.random() * 1000)}${img.name}`

            }
            const image = isImage(productImage)
            const destination = './public/productImg/' + image
            // move file
            await productImage.mv(
                destination
            )
            updateObj.thumbnail = image;

        }
        const updateData = await productModel.findByIdAndUpdate(id, updateObj, {
            new: true
        });
        if (!updateData) {
            return sendNotFound(res)
        }
        return sendSuccess(res, "update data successfully", updateData)



    } catch (error) {
        return sendError(res)

    }

}

// add_images Api
const add_images = async (req, res) => {
    try {
        const { id } = req.params;
        const otherImage = req.files.images
        const product = await productModel.findById(id);
        if (!product) {
            return sendNotFound(res)
        }
        if (!req.files || !req.files.images) {
            return sendNotFound(res, "no images uploaded")
        }
        const images = Array.isArray(req.files.images) ? req.files.images : [req.files.images]
        const images_names = [];
        for (let image of images) {

            function otherImg(img) {
                return `${Date.now()}${Math.floor(Math.random() * 1000)} ` + img.name


            }
            const otherProImg = otherImg(image)
            const images_name = otherProImg;
            const destination = './public/productImg/otherImg/' + images_name
            await image.mv(destination);
            images_names.push(images_name);

        }
        product.images.push(...images_names);
        await product.save()
        return sendSuccess(res, "images uploaded", product)
    } catch (error) {
        return sendError(res)

    }

}

const deleteImgs = async (req, res) => {
    try {
        const { id } = req.params
        const { images_name } = req.body;
        const product = await productModel.findById(id)
        if (!product) sendNotFound(res);
        await productModel.findByIdAndUpdate(id, { $pull: { images: images_name } });
        fs.unlink(`./public/productImg/otherImg/${images_name}`, (err) => {
            if (err) console.log("unbale to delete file")
            return sendSuccess(res, "deleted successfully");

        })

    } catch (error) {

    }
}
module.exports = { create, get, editData, updateData, add_images, deleteImgs, deleteProduct }