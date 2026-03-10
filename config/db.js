const mongoose=require('mongoose');

mongoose.connect("mongodb://127.0.0.1:27017/?directConnection=true&serverSelectionTimeoutMS=2000&appName=mongosh+2.5.1")
.then(()=>{
    console.log("mongodb connected");
})
.catch((error)=>
console.log(err));
