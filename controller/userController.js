import bcrypt from 'bcrypt';
import user from '../model/userModel.js';

const getLogin = (req, res) => {
  try {
    res.render('user/login-user', { Message: "", err: "" });
  } catch (error) {
    console.log(`error in ${error}`);
    res.render('user/login-user', { Message: "something went wrong", err: "" });
  }
};

const getHome = async (req, res) => {
  if (!req.session.userEmail) {
    return res.redirect('/login');  
  }
  res.render('user/home', { Message: "" });
};
const product=async (req,res)=>{
  res.send("swalimnr")
}

const getSignup = (req, res) => {
  try {
    res.render('user/signup-user', { Message: "", err: "" });
  } catch (error) {
    console.log(`it is the ${error}`);
    res.redirect('/signup');
  }
};

const register = async (req, res) => {
  let saltRound = 10;
  try {
    const { name, email, password } = req.body;
    const existing = await user.findOne({ email });

    if (existing) {
      // return res.render('user/signup-user', { Message: "User already exists", err: "" });
      return res.json({success:false,message:'user already exists'})
    } else {
      const hashPassword = await bcrypt.hash(password, saltRound);
      const newUser = new user({ name, email, password: hashPassword });
      await newUser.save();
      // return res.render('user/login-user', { Message: "Registration successful", err: "" });
      return res.json({success:true,message:"registeration successfully"})
    }
  } catch (error) {
    console.log(error);
    return res.render('user/signup-user', { Message: "Something went wrong: " + error, err: "" });
  }

};


const postLogin = async (req, res) => {
  console.log("it is the post method");
  const { email, password } = req.body;

  try {
    const existing = await user.findOne({ email });

    if (!existing) {
      // return res.render('user/login-user', { Message: "User not found", err: "" });
      return res.json({success:false,message:"user not found"})
    }

    const isValid = await bcrypt.compare(password, existing.password);

    if (!isValid) {
      console.log("password is wrong");
      // return res.render('user/login-user', { err: "Incorrect password, try again", Message: "" });
      return res.json({success:false,message:"Incorrect password, try again"})
    }
    req.session.userEmail = existing.email;
    return res.json({success:true,message:"login Successfully"})
    // res.status(200).redirect('/')

  } catch (error) {
    console.log("Error in postLogin:", error);
    // res.render('user/login-user', { Message: "Something went wrong: " + error, err: "" });
    return res.json({success:false,err:"something went wrong"})
  }
};

const userLogout = (req, res) => {
  req.session.destroy((err) => {
    if (err) {
      console.log(`the logout err( ${err} )`);
      res.render('user/home', { Message: "Something went wrong", err: "" });
    } else {
      res.clearCookie('connect.sid');
      res.redirect('/login');
    }
  });
};

export default { getLogin, getSignup, register, postLogin, getHome, userLogout };
