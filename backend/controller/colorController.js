


const { sendFields, sendAlreadyExist, sendCreate, sendError, sendSuccess, sendNotFound, sendDelete, sendUpdate } = require('../helper/helperfun');
const colorRouter = require('../router/colorRouter')
const colorModel = require('../models/colorModel')
const fs = require("fs")

const create = async (req, res) => {
    // res.send("color create")

    try {
        let { name, slug, colorCode } = req.body;
        console.log(name, slug, colorCode)

        if (!name || !slug || !colorCode) {
            return sendFields(res);
        }
        const isExist = await colorModel.findOne({ name });
        if (isExist) {
            return sendAlreadyExist(res);
        }

        else {
            let color = await colorModel.create({
                name,
                slug,
                colorCode
            })
            // console.log(category)
            return sendCreate(res, "color created successfuly", color)
        }

    } catch (error) {
        return sendError(res, "failed")

    }





}

// category api

const get = async (req, res) => {
    // res.send("appi hi")
    try {
        const color = await colorModel.find();
        return sendSuccess(res, "color found", color)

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

        const color = await colorModel.findById(_id);
        // console.log(category);
        if (!color)
            return sendNotFound(res);
        const colorStatusUpdate = await colorModel.findByIdAndUpdate(_id, { [field]: !color[field] },
            { new: true }
        )
        return sendUpdate(res, "Udate succesfully", colorStatusUpdate);


    } catch (error) {
        return sendError(res, error)

    }
}

// // delete api
const deleteColor = async (req, res) => {
    try {
        const { _id } = req.params
        console.log(_id)

        const color = await colorModel.findById(_id);
        console.log(color);

        if (!color) {
            return sendNotFound(res, "color  not found")
        }

        const deleteColorCode = await colorModel.findByIdAndDelete(_id);

        if (!deleteColorCode) {
            return sendNotFound(res, "color data not found")
        }

        return sendDelete(res, "Data Deleted Successully", deleteColorCode)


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
        const editData = await colorModel.findById(id);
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
        const { name, slug, colorCode } = req.body
        let updateObj = {
            name,
            slug,
            colorCode
        }
        const oldCategory = await colorModel.findById(id)

        if (oldCategory) {

            const updateData = await colorModel.findByIdAndUpdate(id, updateObj, {
                new: true
            })
            return sendSuccess(res, "update data successfully", updateData)
        };

        return sendNotFound(res)





    } catch (error) {
        return sendError(res)

    }

}
module.exports = { create, get, deleteColor, editData, updateData, update }