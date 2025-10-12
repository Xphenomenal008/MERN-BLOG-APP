const mongoose=require("mongoose")
const Emailverficationcode=new mongoose.Schema({
    email:{
        type:String
    },
    code:{
        type:Number
    }

},{timestamps:true})
module.exports=mongoose.model('Emailcode',Emailverficationcode)