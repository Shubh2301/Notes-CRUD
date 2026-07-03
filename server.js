const express=require('express')
const connectToDB=require('./src/db/db')
const noteModel=require('./src/models/note.model')

const app=express();

app.use(express.json())


//POST
app.post('/notes',async(req,res)=>{
    const{title,content}=req.body

    console.log(title,content);

   await noteModel.create({
        title,content
    })

    res.json({
        message:"Note created successfully"
    })  
})

//GET
app.get('/notes',async(req,res)=>{
    const notes=await noteModel.find()

    res.json({
        message:"Note fetch successfully",
        notes
    })
})

//DELETE
app.delete('/notes/:id',async(req,res)=>{
    const noteId=req.params.id

    await noteModel.findOneAndDelete({
        _id:noteId
    })
   
    res.json({
        message:"Note deleted"
    })
})

//PATCH
app.patch('/notes/:id',async(req,res)=>{
    const noteId=req.params.id
    const{title}=req.body
    

    await noteModel.findOneAndUpdate({
        _id:noteId
    },{
        title:title
    })

    res.json({
        message:"Note updated successfully"
    })
})

connectToDB()


app.listen(3000,()=>{
    console.log("Server is running on port 3000");
})



