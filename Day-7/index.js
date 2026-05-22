const express= require('express');
const mongoose= require('mongoose');

const PORT = 8000
const mongoUrl='mongodb://127.0.0.1:27017'
const app = express()

app.use(express.urlencoded({extended:false}))

// Mongoose Connnection
mongoose.connect(mongoUrl+"/test-user").then((result) => {
    console.log("Connected to mongo DB.")
}).catch((err) => {
    console.log("Some error occured while connecting to mongo DB.");
});

// Define Schema
const userSchema = new mongoose.Schema({
    firstName:{
        type:String,
        required:true
    },
    lastName:{
        type:String
    },
    email:{
        type:String,
        required:true,
        unique:true
    },
    age:{
        type:Number
    },
    gender:{
        type:String
    }
},{timestamps:true})

// Create Model
const User = mongoose.model('user',userSchema)



app.route('/users')
.get(async (req,res)=>{
    const getUsers = await User.find({});
    return res.json({data:getUsers})
}).post(async (req,res)=>{
const body = req.body;

const createdUser = await User.create({
    firstName:body.firstName ,
    email: body.email,
    lastName:body.lastName,
    age:body.age,
    gender:body.gender
});
console.log(createdUser);

return res.status(201).json({msg:"Created Sucessfully"})

})

app.route("/users/:id").get(async (req,res) => {
    const id = req.params.id
    const user =await User.findById(id)

    return res.json(user)
}).patch(async (req,res) => {
    const id = req.params.id
    await User.findByIdAndUpdate(id,{...req.body})
    
    
    return res.json({msg:"Success"})
}).delete(async (req,res)=>{
    const id = req.params.id
    await User.findByIdAndDelete(id)


    return res.json({msg:"Success"})
    

})



app.listen(PORT,()=> console.log("Server started!!"))





