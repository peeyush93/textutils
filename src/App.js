import './App.css';
import About from './Component/About';
import Navbar from './Component/Navbar';
import Textform from './Component/Textform';
import React, { useState } from 'react';
import Alert from './Component/Alert';
import {
  BrowserRouter as Router,
  Routes,
  Route
} from "react-router-dom";

function App() {

  const [darkMode, setmode] = useState('light');
  const [alert, setAlert] = useState(null);

  const showAlert = (message, type) => {
    setAlert({
      msg: message,
      type: type
    });

    setTimeout(() => {
      setAlert(null);
    }, 1000);
  };

  const toggleMode = () => {
    if(darkMode === 'light'){
      setmode('dark');
      document.body.style.backgroundColor="black";
      showAlert("Dark mode has been enabled", "success");
    } else {
      setmode('light');
      document.body.style.backgroundColor="white";
      showAlert("Light mode has been enabled", "success");
    }
  };

  return (
    <Router>
      <Navbar title="TextUtils" mode={darkMode} toggleMode={toggleMode}/>
      <Alert alert={alert}/>
      
      <div className='container my-3'>
        <Routes>

          <Route path="/about" element={<About />} />

          <Route path="/" element={
            <Textform 
              showAlert={showAlert} 
              heading="Enter text here"
            />
          } />

        </Routes>
      </div>
    </Router>
  );
}

export default App;