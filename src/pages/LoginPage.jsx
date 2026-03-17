import React from"react";
import{Link} from 'react-router-dom';
import './LoginPage.css'
import{Route} from'react-router';
function LoginPage(){
    return(
    <div className="Login">
       <div className="Facebook">
         <div className="Facebooktext">
          facebook
         </div>
         <div className="Title">
          Facebook helps you connect and share<br></br> with the people in your life.
         </div>
       </div>
       <div className="LoginContainer">
        <div className="Logindetails">
          <input type="email" placeholder="Email address or phone number" ></input><br></br>
          <input type="password" placeholder="Password"></input><br></br>
          
          <Link to="/HeaderArea"><button className="btn">LogIn</button></Link>
        </div>
        <div className="Forget"><a href="Forget">Forgotten Password</a>
        <br></br>
        <button className="btns">Create new Account</button>
        </div>
        <p></p>
        <br></br>
        <div className="page">
          <a href="createpage">Create a Page</a> for a celebrity ,brand or business.
        </div>
       </div>
    </div>
     )
}
export default LoginPage;