const {Schema, model} = require("mongoose");
const postSchema = new Schema({
    post:{
        type: String,
        required: true
    },
    desc:{
        type: String,
        required: true
    },
    user:{
        type: String,
        required: true
    },
    phno:{
        type: Number,
        required: true
    }
},
{timestamps: true})

module.exports = model("PostApp", postSchema, "PostApp");