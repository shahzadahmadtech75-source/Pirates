import app from './app.js'
import express from 'express'
import connectDB from './src/db/connect.js'
import { Note } from './src/models/note.model.js'
import multer from 'multer'
import uploadFile from './src/services/service.services.js'
import { configDotenv } from 'dotenv'
import { postModel } from './src/models/post.model.js'
import cors from 'cors'
app.use(cors())
app.use(express.json())

await connectDB()


const upload = multer({
    storage: multer.memoryStorage()
})

app.post('/postImage' , upload.single("image") ,async(req , res) => {
    console.log(req.body)
    console.log(req.file)
    const result = await uploadFile(req.file.buffer)
    console.log(result)

    const post = await postModel.create({
        image : result.url,
        caption: req.body.caption
    })
    res.status(201)
    .json({
        message: "Post uploaded successfully",
        post
    })
})

app.get("/posts" , async(req,res) => {
    const posts = await postModel.find()

    res.status(201).
    json({
        message : "Posts fetched successfully",
        posts
    })
})

app.delete('/deletePost/:id' , async(req,res) => {
    const id = req.params.id
    const postId = await postModel.findById(id)
    if(!postId){
        return res.status(400)
        .json({
            message : "Post not Found"
        })
    }
    await postModel.findOneAndDelete(postId)
    return res.status(201).
    json({
        message : "Post Deleted Successfully"
    })
    
})

app.listen(3000 , ()=>{
    console.log("Serving is running on port 3000");
    
})