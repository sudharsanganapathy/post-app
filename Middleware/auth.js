const jwt = require('jsonwebtoken');

exports.protect = async(req, res, next)=>{
    if(req.headers.authorization && req.headers.authorization.startsWith("Bearer")){
        let token = req.headers.authorization.split(" ")[1];
        try{
            jwt.verify(token, process.env.JWT_SECRET_KEY);
            next();
        }
        catch(error){
            res.status(401).json({success: false, message: error});
        }
    }
    else{
        res.status(401).json({success: false, message: "Token is Reqiured"});
    }
}