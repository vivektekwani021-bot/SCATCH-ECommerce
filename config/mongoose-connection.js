const mongoose = require("mongoose");

const dbgr = require("debug")("development:mongoose")
const config = require("config");
// Database connect
 let  check_mongo = mongoose.connect(`${config.get("MONGO_URI")}/scatch`)
.then(function(){
   
    dbgr("connnected")
})
.catch(function(err){
     dbgr.log(err)
})
//console.log(check_mongo.connection.host);
//console.log(` Connect To Mongo db : ${connectionInstance.connection.host}`);
module.exports = mongoose.connection;