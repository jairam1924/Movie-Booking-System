import api from './api'
import axios from 'axios'

export const getTheaters=async()=>{
    const response=await axios.get(`${api}/theaters`);
    return response.data;

}