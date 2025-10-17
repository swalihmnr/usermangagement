import express from'express';
import middleware from '../middleware/adminAuth.js'
const router=express.Router();
import adminController from'../controller/adminController.js'
router.get('/login',middleware.isLogin,adminController.adminLogin)
router.get('/userManage',middleware.checkSession,adminController.userManegement)
router.post('/login',adminController.postLogin)
router.post('/user-edit',adminController.editUser)
router.delete('/admin/user-delete/:id',adminController.userDelete)
router.post('/add-user', adminController.addUser);
router.get('/logout',adminController.adminLogout)



export default router;