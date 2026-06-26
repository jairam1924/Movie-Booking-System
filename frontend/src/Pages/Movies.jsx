/* eslint-disable react-hooks/exhaustive-deps */
import {useState,useEffect} from 'react';
import MovieCard from '../Components/MovieCard';
import {getMovies} from '../Services/movieServices';
function Movies() {
    const [movies,setMovies]= useState([]);

    useEffect(()=>{
        fetchMovies();
    },[]);
    
    const fetchMovies= async()=>{
        try{
            const data=await getMovies();
            setMovies(data);
        }
        catch(error){
            console.log(error);
        }
    };

    

    return (
        <div className='container mt-4'> 
            <div className="row g-4">
                {movies.map((movie)=>(
                    <div className="col-md-4" key={movie.id}>
                        <MovieCard movie={movie}/>
                    </div>
                ))}
            </div>
        </div>
    );
}

export default Movies;