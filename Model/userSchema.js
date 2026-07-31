const {Schema, model} = require("mongoose");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken")

const userSchema = new Schema({
    email:{
        type: String,
        required: true,
        unique: true
    },
    password:{
        type: String,
        required: true,
        select: false
    }
},
{timestamps: true})

userSchema.pre("save", async function(){
    let salt = await bcrypt.genSalt(10);
    this.password = await bcrypt.hash(this.password, salt);
})

// Comparing Entered Pass with Hashed Pass
userSchema.methods.comparePasswords = async function(pass){
    return bcrypt.compare(pass, this.password);
}

// Generating Token
userSchema.methods.generateToken = async function(){
    return jwt.sign({id: this._id}, process.env.JWT_SECRET_KEY, {expiresIn: "2m"});
}

module.exports = model("userApp", userSchema, "userApp");