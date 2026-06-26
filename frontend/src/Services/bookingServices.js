import api from "./api";
import axios from'axios';

export const getBookings=async()=>{
    const response= await axios.get(`${api}/bookings`);
    return response.data;
};