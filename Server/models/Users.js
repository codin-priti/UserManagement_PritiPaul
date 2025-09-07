const mongoose = require('mongoose')

const UserSchema = new mongoose.Schema({
  name: String,
  mobile: String,
  email: String,
  address: String,
  designation: String,
  note: String,
  role: String,
  feature: String,
  profileImage: String
});


const UserModel = mongoose.model("users",UserSchema)
module.exports = UserModel