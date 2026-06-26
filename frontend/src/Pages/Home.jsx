import HomeCard from "../Components/HomeCard";
import { useState,useEffect } from "react";
import { getMovies } from "../Services/movieServices";
import { getTheaters } from "../Services/theaterServices";
import { getBookings } from "../Services/bookingServices";

function Home() {
    const [totalMovies,setTotalMovies]=useState(0);
    const [totalTheaters,setTotalTheaters]=useState(0);
    const [totalBookings,setTotalBookings]=useState(0);

    useEffect(()=>{
        fetchNumbers();
    },[]);
    const fetchNumbers= async()=>{
        try{
            const movies= await getMovies();
            const theaters=await getTheaters();
            const bookings= await getBookings();
            setTotalMovies(movies.length);
            setTotalTheaters(theaters.length);
            setTotalBookings(bookings.length);
        }
        catch(err){console.log(err);}
    }
    return (
        <div className="container mt-4">
            <div className="row g-4">
                <div className="col-md-4"><HomeCard title="Total Movies" number={totalMovies} /></div>
                <div className="col-md-4"><HomeCard title="Total Bookings" number={totalBookings} /></div>
                <div className="col-md-4"><HomeCard title="Total Theaters" number={totalTheaters} /></div>
            </div>
        </div>
    );
}

export default Home;