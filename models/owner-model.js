const mongoose = require("mongoose");

// Schema
const ownerSchema = new mongoose.Schema({
  fullname: {
    type: String,
    required: true,
    minlength: 3,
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
  products: {
    type: Array,
    default: [],
  },
  picture: {
    type: String,
  },
  gstNum: {
    type: String,   
  },
});

// Model
module.exports = mongoose.model("Owner", ownerSchema);
