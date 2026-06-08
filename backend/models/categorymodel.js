
const mongoose = require("mongoose");
const categoryModel = new mongoose.Schema({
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
    is_popular:{
        type:Boolean,
        default:null
    }

},
{
    timestamps:true
}
)
module.exports = mongoose.model("categoryModel",categoryModel)