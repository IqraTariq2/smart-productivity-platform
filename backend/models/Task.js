const mongoose = require("mongoose");

const taskSchema = new mongoose.Schema({
 title:String,
 description:String,
 project:{
  type:mongoose.Schema.Types.ObjectId,
  ref:"Project"
 },
 assignedTo:{
  type:mongoose.Schema.Types.ObjectId,
  ref:"User"
 },
 priority:{
  type:String,
  enum:["low","medium","high"]
 },
 status:{
  type:String,
  enum:["todo","inprogress","done"],
  default:"todo"
 },
 dueDate:Date
});

module.exports = mongoose.model("Task", taskSchema);