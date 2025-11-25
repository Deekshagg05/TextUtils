// import './App.css';
import Navbar from "./Components/Navbar.js";
import Form from "./Components/Form.js";
import Alert from "./Components/Alert.js";
import React, { useState } from "react";

function App() {

  const[mode, setMode] = useState('light');
  const[alert, setAlert] = useState(null);

   const changeAlert = (message, type)=>{
    setAlert({
      msg:message,
      type:type,
    });
    setTimeout(()=>{setAlert(null)},1500);
  }

  const changeMode=()=>{
    if (mode === 'dark'){
      setMode('light');
      document.body.style.backgroundColor = 'white';
      changeAlert('Switched to light mode', 'success');
    } else{
      setMode('dark');
      document.body.style.backgroundColor = 'rgb(14 39 65)';
      changeAlert('Switched to dark mode', 'success');
    }
  };



  return (
  <>
   <Navbar pageTitle="My APP" mode={mode} changeMode = {changeMode}/>
   <Alert alert={alert}/>
   <Form formLabel= "Play around with text" mode={mode} changeAlert={changeAlert}/>
  </>
  );
}

export default App;
