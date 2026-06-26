/* eslint-disable react-hooks/exhaustive-deps */
import {useState,useEffect} from 'react';
import Bookcard from '../Components/BookCard';
import {getBookings} from '../Services/bookingServices';
function Bookings() {
    const [books,setBooks]= useState([]);

    useEffect(()=>{
        fetchBooks();
    },[]);
    
    const fetchBooks= async()=>{
        try{
            const data=await getBookings();
            setBooks(data);
        }
        catch(error){
            console.log(error);
        }
    };

    

    return (
        <div className='container mt-4'> 
            <div className="row g-4">
                {books.map((book)=>(
                    <div className="col-md-4" key={book.id}>
                        <Bookcard book={book}/>
                    </div>
                ))}
            </div>
        </div>
    );
}

export default Bookings;