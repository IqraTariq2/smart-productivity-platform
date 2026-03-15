const mongoose = require("mongoose");

const projectSchema = new mongoose.Schema({
 name:String,
 description:String,
 team:{
  type:mongoose.Schema.Types.ObjectId,
  ref:"Team"
 },
 deadline:Date,
 status:{
  type:String,
  enum:["active","completed"]
 }
});

module.exports = mongoose.model("Project", projectSchema);