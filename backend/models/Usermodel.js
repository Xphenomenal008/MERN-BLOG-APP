const mongoose = require("mongoose");




const Userschems=new mongoose.Schema({
    name:{
        type:String,
        required:true
    },
    email:{
        type:String,
        required:true,
        unique:true
    },
    password:{
        type:String,
        required:true
    },
    isEmailverified:{
        type:Boolean,
        default:false
    }

    // wishlist:[

    // ],

},{timestamps:true});


module.exports=mongoose.model('User',Userschems)