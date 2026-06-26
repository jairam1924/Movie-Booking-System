const express=require('express');
const cors=require('cors');
const movies=require('./data/movies');

const app=express();
app.use(cors());
app.use(express.json());


app.get('/',(req,res)=>{
    try{
    res.status(200).json(movies);
    }
    catch(err){res.status(500).json({message:"error in fetching data",err});}
});

app.get('/:id',(req,res)=>{
    try{
    const id= req.params.id;
    const movie=movies.find(movie=>movie.id==id);
    if(!movie){res.status(404).json({message:"Movie not found"});}
    
    res.status(200).json(movie);
    }
    catch(err){res.status(500).json({message:"error in fetching data",err});}
});


app.listen(3001,()=>{console.log("Server running at port 3001");});