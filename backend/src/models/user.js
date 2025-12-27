const mongoose=require ("mongoose");
const userSchema=new mongoose.Schema({
    UserName:{
        type:String,
        required:true,
    },
    Email:{
        type:String,
        required:true,
    },
    Password:{
        type:String,
        required:true,
    }
},{
    timestamp:true,
});
module.exports=mongoose.model("User", userSchema);