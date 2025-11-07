import mongoose from "mongoose";

const contact = mongoose.Schema({
    name: {type:String,require:true },
    email: {type:String,require:true,unique:true },
    feedback: {type:String,require: true }
})
const contactcollection = mongoose.model("contacts",contact)

export default contactcollection;