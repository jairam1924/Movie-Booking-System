/* eslint-disable react-hooks/exhaustive-deps */
import {useState,useEffect} from 'react';
import TheaterCard from '../Components/TheaterCard';
import {getTheaters} from '../Services/theaterServices';
function Theaters() {
    const [theaters,setTheaters]= useState([]);

    useEffect(()=>{
        fetchTheaters();
    },[]);
    
    const fetchTheaters= async()=>{
        try{
            const data=await getTheaters();
            setTheaters(data);
        }
        catch(error){
            console.log(error);
        }
    };

    

    return (
        <div className='container mt-4'> 
            <div className="row g-4">
                {theaters.map((theater)=>(
                    <div className="col-md-4" key={theater.id}>
                        <TheaterCard theater={theater}/>
                    </div>
                ))}
            </div>
        </div>
    );
}

export default Theaters;