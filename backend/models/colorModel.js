

const mongoose = require("mongoose");
const colorModel = new mongoose.Schema({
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
    status:{
        type:Boolean,
        default:true
    },
    colorCode:{
        type:String,
        required:true,
        unique:true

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
    
    

},
{
    timestamps:true
}
)
module.exports = mongoose.model("colorModel",colorModel)