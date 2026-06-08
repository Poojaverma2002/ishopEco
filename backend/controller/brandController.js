


const { sendFields, sendAlreadyExist, sendCreate, sendError, sendSuccess, sendNotFound, sendDelete, sendUpdate } = require('../helper/helperfun');
const brandRouter = require('../router/brandRouter')
const brandModel = require('../models/brandModel')
const fs = require("fs")
// const sweetalert = require("sweetalert2")

const create = async (req, res) => {
    try {
        let { name, slug, categoryId } = req.body;
        // console.log(name,slug,categoryId)
        
        // console.log(req.body)
        let brandImage = req.files?.image;

        // console.log(brandImage)
        if (!name || !slug || !brandImage || !categoryId) {
            return sendFields(res);
        }
        const isExist = await brandModel.findOne({ name });
        if (isExist) {
            return sendAlreadyExist(res);
        }

        function brandImg(img) {
            return `${Date.now()}${Math.floor(Math.random() * 1000)} ` + img.name


        }
        const image = brandImg(brandImage)
        // console.log(image)

        const destination = './public/brandImg/' + image
        // console.log(destination)
        brandImage.mv(
            destination,
            async (err) => {
                if (err) {
                    // console.log(err)
                    return sendError(res, "dont allow")
                }
                // console.log("ldfdp")
                try {
                    let brand = await brandModel.create({
                        name,
                        slug,
                        image,
                        categoryId:JSON.parse(categoryId)
                    })
                    // console.log(category)
                    return sendCreate(res, "category created successfuly", brand)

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
        // console.log(query)
        const limit = query.limit? parseInt(query.limit) : 0;
        const page = query.page || 1
        const skip = parseInt((page - 1) * limit)
        const dynamicFilter = {}
        if (query.status) dynamicFilter.status = query.status === "true";
        if (query.is_home) dynamicFilter.is_home = query.is_home === "true";
        if (query.is_best) dynamicFilter.is_best = query.is_best === "true";
        if (query.is_top) dynamicFilter.is_top = query.is_top === "true";
        if (query.is_popular) dynamicFilter.is_popular = query.is_popular === "true";
        if (query.id) dynamicFilter._id = query.id;
        console.log(dynamicFilter)
        const brand = await brandModel.find(dynamicFilter).limit(limit).populate("categoryId");
        return sendSuccess(res, "brand found", brand)

    } catch (error) {
        console.log(error);
        return sendError(res)

    }
}
// update status api
const update = async (req, res) => {
    try {
        const _id = req.params
        // console.log(_id)

        const { field } = req.body
        const allowFields = ["status", "is_home", "is_top", "is_best"]
        if (!allowFields.includes(field)) {
            return res.json({
                msg: "Invalid Field",
                success: false
            })
        }

        const brand = await brandModel.findById(_id);
        // console.log(brand);
        if (!brand)
            return sendNotFound(res);
        const brandUpdate = await brandModel.findByIdAndUpdate(_id, { [field]: !brand[field] },
            { new: true }
        )
        return sendUpdate(res, "Udate succesfully", brandUpdate);


    } catch (error) {
        return sendError(res, error)

    }
}

// // delete api
const deleteCategory = async (req, res) => {
    try {
        const { _id } = req.params

        // console.log(_id)
        const brand = await brandModel.findById(_id);
        if(!brand){
            return sendNotFound(res, "brand not found")
        }
        // console.log(category.image)

        // confirmation alert

        
        
        const deletebrand = await brandModel.findByIdAndDelete(_id);
        
        if (!deletebrand) {
            return sendNotFound(res)
        }
        const imagePath = `./public/brandImg/` + brand.image;
        fs.unlink(imagePath,(err)=>{
            if(err){
                console.log(err,"img dont delete")
            }
            else{
                console.log("image deleted succesfully")
            }
        })
        return sendDelete(res, "Data Deleted Successully", deletebrand)

        
    } catch (error) {
        return sendError(res)
        console.log(error)

    }
}

// // edit api for found old data in form
const editData = async (req, res) => {
    const { id } = req.params
    // console.log(id)
    try {
        const editData = await brandModel.findById(id);
        if (!editData) {
            return sendNotFound(res)
        }
        return sendSuccess(res, "Data Found Successfully", editData)


    } catch (error) {
        console.log(error)
        return sendError(res)
    }
}

// // edit data api
const updateData = async (req, res) => {
    try {
        const { id } = req.params
        const { name, slug } = req.body
        let updateObj = {
            name,
            slug
        }
        const oldBrand = await brandModel.findById(id)
        if (req.files && req.files.image) {
            const fs = require('fs')
            console.log(req.files)
            const brandImg = req.files.image
            if(oldBrand && oldBrand.image){
                const oldPath = './public/brandImg/' + oldBrand.image
                if(fs.existsSync(oldPath)){
                fs.unlinkSync(oldPath)
            }
            }
            function isImage(img) {
                return `${Date.now()} ${Math.floor(Math.random() * 1000)}${img.name}`

            }
            const image = isImage(brandImg)
            const destination = './public/brandImg/' + image
            // move file
            await brandImg.mv(
                destination
            )
            updateObj.image = image;

        }
        const updateData = await brandModel.findByIdAndUpdate(id, updateObj, {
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
module.exports = { create, get, deleteCategory, update , editData, updateData}