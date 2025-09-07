const express = require("express");
const dotenv=require("dotenv")
const app = express();
dotenv.config();

const cookieParser = require("cookie-parser");
const path = require("path");
const db = require("./config/mongoose-connection")
const ownerRouter = require("./routes/ownerRouter")
const userRouter = require("./routes/userRouter")
const productRouter = require("./routes/productRouter")
// Middlewares
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());
app.use(express.static(path.join(__dirname, "public")));


// View Engine
app.set("view engine", "ejs");

// Routes
app.use("/users" ,userRouter);
app.use("/owners" ,ownerRouter);
app.use("/products" ,productRouter);

// Server
app.listen(3000, () => {
  console.log("Server running on http://localhost:3000");
});
