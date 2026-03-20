import React from"react";
import './App.css';
import{BrowserRouter,Routes,Route} from 'react-router-dom';
import LoginPage from './pages/LoginPage';
import HeaderArea from './HeaderArea/HeaderArea';
import Profile from "./Profile/Profile";
import Notify from "./Notify/Notify";
import Messege from "./Messege/Messege";
import Users from "./Users/Users";
import Vid from "./Vid/Vid";

function App() {
  return (
    <div className="App">
      <BrowserRouter>
     <Routes>
      <Route path='/' element={<LoginPage/>}/>
      <Route path='HeaderArea' element={<HeaderArea/>}/>
      <Route path='/Profile' element={<Profile/>}/>
      <Route path='/Notify' element={<Notify/>}/>
      <Route path='/Messege' element={<Messege/>}/>
      <Route path='/Users' element={<Users/>}/>
      <Route path='/Vid' element={<Vid/>}/>
    
     </Routes>
     </BrowserRouter>
      </div> );
}
export default App;
