const isLogin=(req,res,next)=>{
    if(req.session.admin){
        console.log('isLogin middleware runned')
        res.redirect('/admin/userManage');
        
    }else{
        next()
    }
}
// const isAuth=(req,res,next)=>{
//   if(req.session.userEmail){
//     next()
//   }else{
//     res.redirect('/login');
    
//   }
// }
const checkSession=(req,res,next)=>{
    if(req.session.admin){
        next()
    }else{
        res.redirect('/admin/login')
    }
}
export default {isLogin, checkSession}