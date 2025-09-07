const mongoose = require("mongoose");

// Database connect cofig meh kr diya hai
//mongoose.connect("mongodb://127.0.0.1:27017/scatch");

// Schema
const userSchema = new mongoose.Schema({
  fullname: {
    type: String,
    required: true,
    minlength:3
    
    
  },
  email: {
    type: String,
    required: true,
    unique: true,
  },
  password: {
    type: String,
    required: true,
  },
  cart: {
    type: Array,
    default: [],
  },
  isadmin: {
    type: Boolean,
    default: false,
  },
  orders: {
    type: Array,
    default: [],
  },
  contact: {
    type: Number,
  },
  picture: {
    type: String,
  },
  
});

// Model

module.exports = mongoose.model("User", userSchema);
