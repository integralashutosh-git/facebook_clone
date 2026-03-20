import React from "react";
import "./Users.css";
import Bookstor from "../assets/Bookstor.jpg";
import flower2 from "../assets/flower2.jpeg";
import hack from "../assets/hack.jpg.jpeg";
import ashu from "../assets/ashu.jpeg";
import Khushi from "../assets/Khushi.jpeg";
import Ay from "../assets/Ay.jpeg";
import aty from "../assets/aty.jpeg";
import aay from "../assets/aay.jpeg";
import princi from "../assets/princi.jpeg";
import sn from "../assets/sn.jpeg";
import{Link} from 'react-router-dom';
function Users(){
    return (
    <div className="app">
      <header className="topbar">
        <div className="topbar-left">
          <div className="fb-logo">f</div>
          <input type="text" placeholder="Search Facebook" />
        </div>

        <div className="topbar-center">
          <span><Link to="/HeaderArea">🏠</Link></span>
          <span className="active">👥</span>
          <span>☎️</span>
          <span><Link to="/Vid">🎥</Link></span>
        </div>

        <div className="topbar-right">
          <button className="find-btn">Find friends</button>
          <div className="icon">☰</div>
          <div className="icon"><Link to ="/Messege">💬</Link></div>
          <div className="icon"><Link to ="/Notify">🔔</Link></div>
          <img src={hack} alt="profile" className="nav-profile" />
        </div>
      </header>

      <div className="main-layout">
        <aside className="sidebar">
          <h2>Friends</h2>

          <ul className="menu">
            <li className="active-item">Home</li>
            <li>Friend requests</li>
            <li>Suggestions</li>
            <li>All friends</li>
            <li>Birthdays</li>
            <li>Custom lists</li>
          </ul>
        </aside>

        <main className="content">
          <div className="content-top">
            <h2>People you may know</h2>
            <a href="/">See all</a>
          </div>

          <div className="cards">
            <div className="card">
              <img src={ashu} alt="friend" className="card-img" />
              <div className="card-body">
                <h3>Ashutosh Kumar</h3>
                <button className="add-btn">+Add friend</button>
               
              </div>
            </div>

            <div className="card">
              <img src={Khushi} alt="friend" className="card-img" />
              <div className="card-body">
                <h3>Khushi Singh</h3>
                <button className="add-btn">+Add friend</button>
               
              </div>
            </div>

            <div className="card">
              <img src={Ay} alt="friend" className="card-img" />
              <div className="card-body">
                <h3>Ayush Mishra</h3>
                <button className="add-btn">+Add friend</button>
                
              </div>
            </div>

            <div className="card">
              <img src={aty}alt="friend" className="card-img" />
              <div className="card-body">
                <h3>Komal Singh</h3>
                <button className="add-btn">+Add friend</button>
                
              </div>
            </div>

            <div className="card">
              <img src={aay} alt="friend" className="card-img" />
              <div className="card-body">
                <h3>Ayushi Singh</h3>
                <button className="add-btn">+Add friend</button>
               
              </div>
            </div>

            <div className="card">
              <img src= {sn}alt="friend" className="card-img" />
              <div className="card-body">
                <h3>Sanjana</h3>
                <button className="add-btn">+Add friend</button>
              </div>
            </div>
            <div className="card">
              <img src={princi} alt="friend" className="card-img" />
              <div className="card-body">
                <h3>Pooja Dwivedi</h3>
                <button className="add-btn">+Add friend</button>
              </div>
            </div>
            <div className="card">
              <img src={flower2}alt="friend" className="card-img" />
              <div className="card-body">
                <h3>Lucky Singh</h3>
                <button className="add-btn">+Add friend</button>
              </div>
            </div>
            <div className="card">
              <img src={Bookstor} alt="friend" className="card-img" />
              <div className="card-body">
                <h3>Happy Singh</h3>
                <button className="add-btn">+Add friend</button>
                
              </div>
            </div>
            <div className="card">
              <img src={flower2}alt="friend" className="card-img" />
              <div className="card-body">
                <h3>Raju Singh</h3>
                <button className="add-btn">+Add friend</button>
            
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
    );
}
export default Users;