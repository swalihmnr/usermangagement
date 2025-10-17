import mongoose from'mongoose'
const mongoDB=async()=>{
    try{
       await mongoose.connect('mongodb://127.0.0.1:27017/myApp',{
            useNewUrlParser:true,
            useUnifiedTopology:true
        })
        console.log(" ||mongodb://127.0.0.1:27017||running properly... ")
    }catch(err){
        console.error(`something went wrong check this=>{${err}}`);
        process.exit(1)
    }
}
export default mongoDB