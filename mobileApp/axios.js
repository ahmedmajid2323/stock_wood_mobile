import axios from 'axios';

const axiosMobile = axios.create({
    baseURL : 'http://192.168.81.185:3000'
})

export default axiosMobile ;