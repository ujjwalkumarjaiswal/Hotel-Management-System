const mongoose=require('mongoose');

const personschema= new mongoose.Schema({
   name: {
        type: String,
        required: true
  },
    age: {
        type: Number
    },
    work :{
        type : String,
        enum:['chef','waiter','manager'],
        required : true 
    },
    mobile :{
        type:Number,
        required:true 
    },
    email:{
        type : String,
        required:true,
        unique:true 
    },
    
    address:{
        type:String,
        required : true 
    },
    salary:{
        type:Number
    }

    
})

const personModel=mongoose.model('Person',personschema);
module.exports=personModel;