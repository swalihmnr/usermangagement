import mongoose from 'mongoose';
const adminSchema= new mongoose.Schema({
    email:{
        type:String,
        require:true
    },
    password:{
        type:String,
        require:true
    }
})

const admin=mongoose.model('admin',adminSchema);
export default admin;