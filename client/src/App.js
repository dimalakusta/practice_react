import './App.css';

import React, { useState, useEffect } from 'react';
import {AppRoutes} from './components/Routes'
import { BrowserRouter as Router, Route,Routes } from "react-router-dom";
import { LoginForm } from './components/Login/LoginForm';
import { Main } from './components/MainPages/Main';
import { Directories } from './components/MainPages/Directories/Directories';
import { Navigation } from './components/Navigation';





function App() {


  

  return (

    <>
      <AppRoutes/>
    </>

  );
}

export default App;
