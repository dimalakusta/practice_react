import axios from "axios";

export const ax = axios.create({
    baseURL: "http://dev.bustrek.net.ua/api/v1/global",
    headers: {
        "Accept": 'application/json',
        "Content-Type" : 'application/json',
    }
})


export const getToken = async (login, password) => {
    const data = await ax.post('/login',{login: login, password:password});
    return data
}

export const isTokenAlive = async(token) => {
    const data = await ax.post('/ping',{token, token})
    console.log(data);
    return data
}