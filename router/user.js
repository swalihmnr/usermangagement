import express from'express';
import userController from'../controller/userController.js'
import middleWare from'../middleware/auth.js'
const router=express.Router();
router.get('/login',middleWare.isLogin,userController.getLogin);
router.get('/userSignup',middleWare.isLogin,userController.getSignup);
router.post('/userSignup',userController.register);
router.post('/login',userController.postLogin)
router.get('/',middleWare.isAuth,userController.getHome)
router.get('/logout',middleWare.checkSession,userController.userLogout)
export default router;