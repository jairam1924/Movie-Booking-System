const express=require('express');
const cors=require('cors');
const theaters=require('./data/theaters');

const app=express();
app.use(cors());
app.use(express.json());


app.get('/',(req,res)=>{
    try{
        res.status(200).json(theaters);
    }
    catch(err){res.status(500).json({message:"Error while fetching theater data",err});}
});

app.get('/:id',(req,res)=>{
    try{
        const id=req.params.id;
        const theater=theaters.find(th=>th.id==id);
        if(!theater){res.status(404).json({message:"Invaid theater Id, Not found"});}
        res.status(200).json(theater);
    }
    catch(err){res.status(500).json({message:"Error while fetching theater data by Id",err});}
});


app.listen(3002,()=>{console.log("server running in 3002 port");});