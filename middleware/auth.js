const isLogin=(req,res,next)=>{
    if(req.session.userEmail){
        console.log('isLogin middleware runned')
        res.redirect('/');
        
    }else{
        next()
    }
}
const isAuth=(req,res,next)=>{
  if(req.session.userEmail){
    next()
  }else{
    res.redirect('/login');
    
  }
}
const checkSession=(req,res,next)=>{
    if(req.session.userEmail){
        next()
    }else{
        res.render('user/login-user',{err:"",Message:""});
    }
}
export default {isLogin,isAuth,checkSession}