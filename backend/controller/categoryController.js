

const { sendFields, sendAlreadyExist, sendCreate, sendError, sendSuccess, sendNotFound, sendDelete, sendUpdate } = require('../helper/helperfun');
const categoryRouter = require('../router/categoryRouter')
const categoryModel = require('../models/categorymodel')
const fs = require("fs")
const sweetalert = require("sweetalert2");
const { parse } = require('path');

const create = async (req, res) => {
    try {
        let { name, slug } = req.body;
        // console.log(req.body)
        let categoryImage = req.files?.image;

        // console.log(categoryImage)
        if (!name || !slug || !categoryImage) {
            return sendFields(res);
        }
        const isExist = await categoryModel.findOne({ name });
        if (isExist) {
            return sendAlreadyExist(res);
        }

        function categoryImg(img) {
            return `${Date.now()}${Math.floor(Math.random() * 1000)} ` + img.name


        }
        const image = categoryImg(categoryImage)
        // console.log(image)

        const destination = './public/categoryImg/' + image
        // console.log(destination)
        categoryImage.mv(
            destination,
            async (err) => {
                if (err) {
                    // console.log(err)
                    return sendError(res, "dont allow")
                }
                // console.log("ldfdp")
                try {
                    let category = await categoryModel.create({
                        name,
                        slug,
                        image
                    })
                    // console.log(category)
                    return sendCreate(res, "category created successfuly", category)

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


// category api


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
        const category = await categoryModel.find(dynamicFilter).limit(limit);
        return sendSuccess(res, "category found", category)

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

        const category = await categoryModel.findById(_id);
        // console.log(category);
        if (!category)
            return sendNotFound(res);
        const categoryUpdate = await categoryModel.findByIdAndUpdate(_id, { [field]: !category[field] },
            { new: true }
        )
        return sendUpdate(res, "Udate succesfully", categoryUpdate);


    } catch (error) {
        return sendError(res, error)

    }
}

// delete api
const deleteCategory = async (req, res) => {
    try {
        const { _id } = req.params

        // console.log(_id)
        const category = await categoryModel.findById(_id);
        if (!category) {
            return sendNotFound(res, "categroy not found")
        }
        // console.log(category.image)

        // confirmation alert



        const deletedCategory = await categoryModel.findByIdAndDelete(_id);

        if (!deletedCategory) {
            return sendNotFound(res)
        }
        const imagePath = `./public/categoryImg/` + category.image;
        fs.unlink(imagePath, (err) => {
            if (err) {
                console.log(err, "img dont delete")
            }
            else {
                console.log("image deleted succesfully")
            }
        })
        return sendDelete(res, "Data Deleted Successully", deletedCategory)


    } catch (error) {
        return sendError(res)
        console.log(error)

    }
}

// edit api for found old data in form
const editData = async (req, res) => {
    const { id } = req.params
    // console.log(id)
    try {
        const editData = await categoryModel.findById(id);
        if (!editData) {
            return sendNotFound(res)
        }
        return sendSuccess(res, "Data Found Successfully", editData)


    } catch (error) {
        console.log(error)
        return sendError(res)
    }
}

// edit data api
const updateData = async (req, res) => {
    try {
        const { id } = req.params
        const { name, slug } = req.body
        let updateObj = {
            name,
            slug
        }
        const oldCategory = await categoryModel.findById(id)
        if (req.files && req.files.image) {
            const fs = require('fs')
            console.log(req.files)
            const categroyImg = req.files.image
            if (oldCategory && oldCategory.image) {
                const oldPath = './public/categoryImg/' + oldCategory.image
                if (fs.existsSync(oldPath)) {
                    fs.unlinkSync(oldPath)
                }
            }
            function isImage(img) {
                return `${Date.now()} ${Math.floor(Math.random() * 1000)}${img.name}`

            }
            const image = isImage(categroyImg)
            const destination = './public/categoryImg/' + image
            // move file
            await categroyImg.mv(
                destination
            )
            updateObj.image = image;

        }
        const updateData = await categoryModel.findByIdAndUpdate(id, updateObj, {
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
module.exports = { create, get, deleteCategory, update, editData, updateData }