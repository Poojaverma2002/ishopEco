const categoryRouter = require("./router/categoryRouter.js")
const cors = require("cors")

require("dotenv").config();
const express = require("express");

const mongoose = require("mongoose");
const path = require('path')
const server = express();
server.use(express.json());
const fileupload = require('express-fileupload')
server.use(express.static('public'))
server.use(
    fileupload({
        createParentPath: true,
    })
)

server.use(cors({origin:"http://localhost:3000"}))
server.use("/category", require("./router/categoryRouter.js"))
server.use('/brand', require("./router/brandRouter.js"))
server.use('/color', require("./router/colorRouter.js"))
server.use('/product', require("./router/productRouter.js"))

mongoose.connect(process.env.DATABASE_URI).then(
    ()=>{
        console.log("data base connect successfulyy")
        server.listen(
            process.env.PORT,
            ()=>{
                console.log(`server is running on ${process.env.PORT}`)
            }

        )

    }
).catch(
    (error)=>{
        console.log(error);

    }
)


