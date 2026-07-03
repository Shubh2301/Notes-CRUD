const mongoose=require('mongoose');
const dns=require('dns');

dns.setServers(['8.8.8.8','8.8.4.4'])

function connectToDB(){
    mongoose.connect("mongodb+srv://shubhamkamble3011_db_user:06MZEgI3grDTGDCo@cluster0.0anzsfc.mongodb.net/122-DB")
    .then(()=>{
        console.log("connected to DB");
    })
    .catch(err=>{
        console.log(err);    
    })
}

module.exports=connectToDB