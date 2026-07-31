const { Router } = require("express");
const multer = require("../Config/multer");
const { createPost, allPost, singlePost, updatePost, deletePost } = require("../Controller/postController");
const router = Router();
const {protect} = require("../Middleware/auth");


router.post("/posts", multer.single("post"), createPost);
router.get("/posts", protect, allPost);
router.get("/posts/:id", protect, singlePost);
router.put("/posts/:id", multer.single("post"), updatePost);
router.delete("/posts/:id", protect, deletePost);
module.exports = router;