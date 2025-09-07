const express = require('express')
const mongoose = require('mongoose')
const cors = require('cors')
const UserModel = require('./models/Users')


const app = express()
app.use(cors())
app.use(express.json({ limit: '10mb' }));  
mongoose.connect("mongodb://127.0.0.1:27017/UsersManagement")


//Add the users
app.post("/createUser" ,(req, res) =>{
    UserModel.create(req.body)
    .then(users => res.json(users))
    .catch(err => res.json(err))
})


//To fetch the details of all users
app.get("/users",  (req, res) => {
    UserModel.find({})
    .then(users => res.json(users))
    .catch(err => res.json(err))
})

//UPDATE THE USERS
app.put("/users/:id", (req, res) => {
  UserModel.findByIdAndUpdate(req.params.id, req.body, { new: true })
    .then(updatedUser => res.json(updatedUser))
    .catch(err => res.json(err))
})


//Delete the users
app.delete("/users/:id", (req, res) => {
  UserModel.findByIdAndDelete(req.params.id)
    .then(() => res.json({ deletedID: req.params.id }))
    .catch(err => res.json(err))
})




app.listen(5000,() =>{
    console.log("Server is Running")
})