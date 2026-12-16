

const express=require('express');
const indexRouter=require('./Routes/Router')
const cors = require("cors");
const app=express()

// to show body format 
app.use(cors());
app.use(express.json())
app.use("/",indexRouter)


// assigning a port to use
app.listen(3001,(err)=>{
    if(err)
    {
       console.log("something went wrong") 
    }
    console.log("app is lisatening on 3001")
})