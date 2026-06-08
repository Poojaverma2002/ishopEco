

const mongoose = require("mongoose");
const categoryModel = require('../models/categorymodel');

const brandModel = require("./brandModel");
const colorModel = require("./colorModel");
const productModel = new mongoose.Schema({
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
    thumbnail:{
        type:String,
        default:null
        
    },
    shortDescription:{
        type:String,
        maxLength:200

    },
    longDescription:{
        type:String,

    },
    originalPrice:{
        type:Number,
        default:200

    },
    discountPrice:{
        type:Number,
        default:5

    },
    finalPrice:{
        type:Number,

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
    
    categoryId:{
        type: mongoose.Schema.Types.ObjectId,
        ref:categoryModel,
    },
    brandId:{
        type: mongoose.Schema.Types.ObjectId,
        ref:brandModel,
    },
    colorIds:[{
        type: mongoose.Schema.Types.ObjectId,
        ref:colorModel,
    }],
    thumbnail:{
        type:String,
        default:null

    },
    images:[{
        type:String,

    }],
    stock:{
        type:Boolean,
        default:true

    },
    topCelling:{
        type:Boolean,
        default:false

    },

},
{
    timestamps:true
}
)
module.exports = mongoose.model("productModel",productModel)