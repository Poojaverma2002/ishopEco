

const mongoose = require("mongoose");
const categoryModel = require('../models/categorymodel')
const brandModel = new mongoose.Schema({
    name:{
        type:String,
        required:true,
        unique:true,
        minLength: 4,
        maxLength:20
    },
    slug:{
        type:String,
        required:true,
        unique:true,
        minLength:4,
        maxLength:20
    },
    image:{
        type:String,
        default:null
        
    },
    status:{
        type:Boolean,
        default:true
    },
    is_home:{
        type:Boolean,
        default:null
    },
    is_best:{
        type:Boolean,
        default:null
    },
    is_top:{
        type:Boolean,
        default:null
    },
    
    categoryId:[{
        type: mongoose.Schema.Types.ObjectId,
        ref:categoryModel,
        default:[]
    }]

},
{
    timestamps:true
}
)
module.exports = mongoose.model("brandModel",brandModel)