const mongoose=require("mongoose")

const seatingSchema=new mongoose.Schema({
    rollNo:{type:String,required:true,index:true,match: /^\d{13}$/},
    subject:String,
    room:String,
    date:String,
    timing:String
})

module.exports= mongoose.model("Seating",seatingSchema)