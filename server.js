import express from'express';
const app=express();
import env from'dotenv'
env.config()
import session from'express-session';
import noCache from'nocache'
import mongoose from'./config/dataBase.js'
import path from'path'
import flash from'connect-flash'
import adminRouter from'./router/admin.js';
import userRouter from'./router/user.js'
import { fileURLToPath } from 'url';
const __fileneme = fileURLToPath(import.meta.url);
const __dirname=path.dirname(__fileneme)
app.set('view engine','ejs');
app.use(express.json())
app.use(express.urlencoded({extended:true}))
app.set('views',path.join(__dirname,"views"))
app.use(session({
    secret:process.env.SCRETE_KEY,
    resave:false,
    saveUninitialized:false
}))
app.use(noCache())

app.use(flash());

app.use(express.static(path.join(__dirname,"public")))
app.use('/admin',adminRouter);
app.use('/',userRouter);



mongoose()
app.use((req,res)=>{
    res.status(404).send(`page not found`)
})

app.listen(process.env.PORT,()=>{
    console.log("port running on 3000")
})