const errorResponse = require("../Middleware/errorResponse");
const userSchema = require("../Model/userSchema");

// Creating User

exports.createUser = async (req, res) => {
  const payLoad = {
    email: req.body.email,
    password: req.body.password,
  };
  await userSchema.create(payLoad);
  res
    .status(201)
    .json({ success: true, message: "User Created Successfully", payLoad });
};

// Login User

exports.loginUser = async(req, res, next)=>{
    const {email, password} = req.body;

    if(!email || !password){
        // res.status(404).json({ success: false, message: "Email & Password Is Not Exist"});
        return next(new errorResponse("Username or Password is Missing", 404));
    }

    const user = await userSchema.findOne({email}).select("password");
    // console.log(user);

    if(!user){
        // res.status(404).json({ success: false, message: "No User Found"});
        return next(new errorResponse("No User Found", 404));
    }
    else{
       let isMatch = await user.comparePasswords(password);
       if(!isMatch){
        // res.status(404).json({ success: false, message: "Invalid Password"})
        return next(new errorResponse("Invalid Password", 404));
       }
        else{
            let token = await user.generateToken();
            res.status(200).json({ success: true, message: "Login Successful", token});
        }
    }
}