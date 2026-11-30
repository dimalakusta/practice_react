import React from "react";

import { LoginForm } from "./Login/LoginForm";
import { BrowserRouter as Router, Routes, Route, Navigate,} from 'react-router-dom';
import { routers } from "../routers";
import { isTokenAlive } from "../api/axios";
import { Navigation } from "./Navigation";




export const AppRoutes = () => {

    const [aliveToken, setAliveToken] = React.useState(false) 
 
    if (localStorage.getItem('token')) {
        isTokenAlive(localStorage.getItem("token")).then(data => {
            data.data.token ? setAliveToken(true) : setAliveToken()
            // console.log(data)
        }).catch(error => {
            // console.log("error " + error.response.data.message)
            localStorage.removeItem('token')
            localStorage.removeItem('name')
            window.location.reload()
        })
    }
    // console.log(aliveToken)
    return (
        <div className={localStorage.getItem('token') ? "wrapper" : ""}>
            <Router>

                {
                    localStorage.getItem('token') ? <Navigation /> : <></>
                }
                <Routes>

                    {
                        localStorage.getItem('token') ? <Route path="/" element={localStorage.getItem("token") ? <Navigate to='/main' /> : <Navigate to='/' />} /> :
                            <Route path="/" Component={LoginForm} />
                    }

                    {
                        localStorage.getItem("token") ?
                            routers.map((route, index) => (
                                <Route key={index} path={route.path} Component={localStorage.getItem("token") ? route.component.name : LoginForm}></Route>
                            )) : <Route path="*" element={<Navigate to='/' />} />
                    }
                    <Route path="*" element={<Navigate to='/' />} />

                </Routes>

            </Router>

        </div>


    )
}