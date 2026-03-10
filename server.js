const express=require('express');
const app=express();
 const db =require('./config/db');
 

 const bodyParser=require('body-parser');
  app.use(bodyParser.json())//req.body;
  
  const personRoutes=require('./routes/personRoutes');
app.use('/person',personRoutes);


app.get("/",(req,res)=>{
       res.send("this is home page");

})


// learning post method used to data from frontend;







app.listen(3000,()=>
    console.log("server is live"));