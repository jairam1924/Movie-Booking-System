import api from './api';
import axios from 'axios'

export const getMovies= async() =>{
    const response= await axios.get(`${api}/movies`);
    return response.data;
};

