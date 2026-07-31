const multer = require("multer");

const media = multer.diskStorage({
    destination: (req, file, cb)=>{
        cb(null, "Media");
    },
    filename: (req, file, cb)=>{
        cb(null, Date.now() + file.originalname);
    },
});

const upload = multer({storage: media});

module.exports = upload;