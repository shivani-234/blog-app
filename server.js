// const express = require('express');
// const app = express()

// app.get('/', (req,res) => {
//     // to show the response with  status code 
//     res.status(200).send ('get api hit')
// })

// app.get('/admin', (req,res) => {
//     // to show the response with  status code 
//     res.status(200).send ('admin api')
// })

// app.get('/faculty', (req,res) => {
//     // to show the response with  status code 
//     res.status(200).send ('faculty api')
// })
    
    
//  app.listen(3000, () => {
//     console.log('application running on port 3000')
//  })
// const express = require('express');
// const mongose = require('mongoose');
// const  app = express();
// app.use(express.json())
// to establish to mongoDB connect with
//mongoose.cnnect("mongodb://chauhanshivani985_db_user:T2GvtvrkSrHLtViX@ac-zd6xa2z-shard-00-00.go1gm2e.mongodb.net:27017,ac-zd6xa2z-shard-00-01.go1gm2e.mongodb.net:27017,ac-zd6xa2z-shard-00-02.go1gm2e.mongodb.net:27017/?ssl=true&replicaSet=atlas-xdu1k2-shard-0&authSource=admin&appName=Cluster0/blogdb")

import express  from "express";
import mongoose from "mongoose";
import dotenv from "dotenv";
// to load dotenv confliguration
dotenv.config()
const app=express()
app.use(express.json())
app.get('/home',(req,res)=>{
    res.status(200).send('it is the api')
})

// to establiush the mongodb connection with express
mongoose.connect(process.env.MONGO_URI)
.then(()=>{
    console.log("mongo database connected")
})
.catch(

err =>console.error("err is ",err.message)
)
// create blog schema with title description 
const blogSchema = new mongoose.Schema({
    title:{type:String ,required:true},
    description:{type:String,required:true},
    emailid:{type:String,required:true}

});
const Blog = mongoose.model("Blog",blogSchema);
// create insert blog api
app.post('/',async (req,res)=>{
//to handl the error  using try-catch
try{
    const blog = await Blog.create(req.body)
    res.status(201).json(blog)

 } catch(error){

res.status(400).json({message:error.message});
}
});

 app.listen(process.env.PORT,() => {
    console.log("server is running code",process.env.PORT)
});










