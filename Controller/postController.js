const postSchema = require("../Model/postSchema");
const path = require("path");
const fs = require("fs/promises");

// Creating Post

exports.createPost = async (req, res) => {
    const payLoad = {
        post: req.file.path,
        desc: req.body.desc,
        user: req.body.user,
        phno: req.body.phno,
    };
    await postSchema.create(payLoad);
    res.status(201)
        .json({ success: true, message: "Post Created Successfully", payLoad });
}

// Fetching all Post

exports.allPost = async (req, res) => {
    let payLoad = await postSchema.find();
    res.status(200).json({
        success: true,
        message: "All Post Fetched Successfully",
        payLoad
    });
}

// Fetching Single Post

exports.singlePost = async (req, res) => {
    let payLoad = await postSchema.findOne({ _id: req.params.id });
    res.status(200).json({
        success: true,
        message: "Single Post Fetched Successfully",
        payLoad
    });
}

// Updating Post

exports.updatePost = async (req, res) => {

    const post_data = await postSchema.findOne({_id: req.params.id});

    if(!post_data.post){
         res.status(200).json({
         success: false,
         message: "No Img Found"
    });
    }

    if(post_data.post){
        let filePath = path.join(__dirname, "..", post_data.post);
        await fs.unlink(filePath);
    }
    else{
        console.log("Img Not Found");     
    }

    let post = req.file.path;
    let data = req.body;

    await postSchema.updateOne(
        { _id: req.params.id },
        { $set: { post, ...data } }
    );
    res.status(200).json({
        success: true,
        message: "Post Updated Successfully"
    });
}

// Deleting Post

exports.deletePost = async (req, res) => {

    const post_data = await postSchema.findOne({_id: req.params.id});

    if(!post_data.post){
         res.status(200).json({
         success: false,
         message: "No Img Found"
    });
    }

    if(post_data.post){
        let filePath = path.join(__dirname, "..", post_data.post);
        await fs.unlink(filePath);
    }
    else{
        console.log("Img Not Found");     
    }

    await postSchema.deleteOne({ _id: req.params.id });
    res.status(200).json({
        success: true,
        message: "Post Deleted Successfully"
    });
}