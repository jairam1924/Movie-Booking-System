const express=require('express');
const cors=require('cors');
const axios=require('axios');
const bookings=require('./data/bookings');

const app=express();
app.use(express.json());
app.use(cors());

app.get('/',async(req,res)=>{
    try{
        const result=[];
        for(const booking of bookings){
            const movieResponse=await axios.get(`http://localhost:3001/${booking.movieId}`);
            const theaterResponse=await axios.get(`http://localhost:3002/${booking.theaterId}`);
            result.push({
                bookingId:booking.bookingId,
                movie: movieResponse.data.title,
                theater: theaterResponse.data.name,
                tickets:booking.tickets
            });
        }
        res.status(200).json(result);

    }
    catch(err){res.status(500).json({message:"Error while fetching booking data",err});}
})




app.listen(3003,()=>{console.log("server running at port 3003");});