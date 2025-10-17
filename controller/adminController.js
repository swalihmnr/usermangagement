import admin from '../model/adminModel.js'
import userModel from '../model/userModel.js'
import bcrypt from 'bcrypt'
import mongoose from 'mongoose'
const adminLogin=async(req,res)=>{
   try {
    
     res.render('admin/login',{Message:""})
   } catch (error) {
    res.redirect('/admin/login')
    console.log(`it is the error${error}`)
    
   }

}
const postLogin=async(req,res)=>{
  try {
    let users= await userModel.find()
    const {email,password}=req.body;
    const existing= await admin.findOne({email});
    if(!existing){
      return res.json({success:false,message:"admin not exists",field:false});
    }else{
      
      const isMatch= await bcrypt.compare(password,existing.password )  
      if(!isMatch){
        return res.json({success:false,message:"Incorrect password try again ",field:true})
      }else{
       req.session.admin=true; 
    res.json({success:true,message:"admin login successfully"})
      }
    }
  
} catch (error) {
  console.log(error)
}



}
const userManegement=async(req,res)=>{
  let users= await userModel.find();
  res.render('admin/user-management',{users})
}
const editUser = async (req, res) => {
  try {
    const { email, name, id } = req.body;
    const objectId = new mongoose.Types.ObjectId(id);
   
    let updateData = { };
    if (email && email.trim() !== '') {
  updateData.email = email.trim();
}

if (name && name.trim() !== '') {
  updateData.name = name.trim();
}

  if(updateData.email){
    const existing= await userModel.findOne({email:updateData.email,_id:{$ne:objectId}})
        console.log(existing+'existing user')
        if(existing){
          return res.json({success:false,message:"Email already exists"});
        }

  }
    const user = await userModel.findByIdAndUpdate(objectId, { $set: updateData }, { new:true });


    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }
    
    console.log("Updated User:", user);
    let Email=await userModel.findOne({email:email})
    
    
   return res.json({dEmail:Email.email,success:true,message:"updated user"})

  } catch (error) {
    console.error("Error updating user:", error);
    res.status(500).json({ message: "Internal server error" });
  }
  
}
const userDelete = async (req, res) => {
  try {
    const { id } = req.params;  
    await userModel.findByIdAndDelete(id); 

    res.json({ success: true, message: "User deleted successfully" });  
  } catch (error) {
    console.error("Error deleting user:", error);
    res.status(500).json({ success: false, message: "Internal server error" });
  }
}
const addUser = async (req, res) => {
  try {
    const users=await userModel.find()
    const { name, email, password } = req.body;
    const existingUser = await userModel.findOne({ email });
    if (existingUser) {
      res.json({success:false,err_msg:"email already exists"})
    }
    const hashPassword = await bcrypt.hash(password, 10);
    const newUser = new userModel({
      name,
      email,
      password: hashPassword
    });
    await newUser.save();
    res.json({success:true,err_msg:"user added successfully"})
  } catch (error) {
    console.error("Error adding user:", error);
    res.status(500).json({ success: false, message: "Internal server error" });
  }
};
 const adminLogout=(req,res)=>{
    req.session.destroy((err)=>{
        if(err){
            console.log(`the logout err( ${err} )`)
            res.render('/user-management',{Message:"something went wrong"})
        }else{
            res.clearCookie('connect.sid'); 
            res.redirect('/admin/login')
        }
    })
 }

export default{adminLogin,userManegement,postLogin,editUser,userDelete,addUser,adminLogout}