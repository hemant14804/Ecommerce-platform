import User from "../model/User.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
//import { randomBytes } from "node:crypto";
import sendEmail from "../utils/sendEmail.js";

const generateAccessToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: "7d" });
};

const registerUser = async (req, res) => {
  const {name, email, password, role} = req.body;

  const existingUser = await User.findOne({email});

  if(existingUser){
    res.status(400).json({message: "User already exists"});
    return; 
  }
  const salt  = await bcrypt.genSalt(10);


  const hashedPassword = await bcrypt.hash(password, salt); 


 const user  =  await User.create ({
  name,
  email,
  password: hashedPassword,
  role
 })



  const otp = Math.floor(100000 + Math.random() * 900000); // Generate a random 6-digit OTP

 const message = `Welcome, ${user.name} to this application Your OTP for this application is: ${otp}`;

  await sendEmail(email, "OTP Verification", message);

 res.status(201).json({
  _id: user._id,
  name: user.name,
  email: user.email,
  role: user.role,
  token: generateAccessToken(user._id),
 });


}



const loginUser = async (req, res) => {
  const { email, password } = req.body; 

  try {
    const user = await User.findOne({ email });

    if(user && (await bcrypt.compare(password, user.password))) {
      res.json ({
        _id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
        token: generateAccessToken(user._id),
      });
    } else {
      res.status(401).json({ message: "Invalid email or password" });
    }
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
};

const getUser = async (req, res) => {
  try {
    const users = await User.find({}).select("-password");
    res.json(users);
   
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
};
export { registerUser, loginUser, getUser };