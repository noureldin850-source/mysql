const mysql = require("mysql2/promise")
const express = require("express")
const app = express()
const {connectDB} = require("./db.js")
const bootstrap = require("./bootstrap")
PORT = 3000

bootstrap(app,express);

app.listen(PORT,()=>{
    console.log(`server is running on port ${PORT}`);
})


