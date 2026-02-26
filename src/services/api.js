import axios from 'axios'


// URL da API https://api.themoviedb.org/3/movie/now_playing?api_key=9f7f893d487828c46118e177f7d13a69
// base da API https://api.themoviedb.org/3/

const api = axios.create({
    baseURL: 'https://api.themoviedb.org/3/'
})

export default api;