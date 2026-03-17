import React from 'react';
import './MainArea.css';
import komal from "../assets/komal.jpg.jpeg";
import hack from "../assets/hack.jpg.jpeg";
import js from "../assets/js.jpg.jpeg";
import trend from "../assets/trend.jpeg";
import krishna from "../assets/krishna.jpeg";
import face from "../assets/face.jpeg";
import flower from "../assets/flower.jpeg";
import i from "../assets/i.jpg";
import shadow from "../assets/shadow.png";
import sagarRatna from "../assets/sagarRatna.jpg";
import meanstack from "../assets/meanstack.jpg.jpeg";
import { FaFacebookMessenger,FaFontAwesomeFlag,FaMedrt,FaAngleDown ,FaSearch,FaUserFriends,FaGrin} from 'react-icons/fa';
import { MdMoreHoriz, MdVideoCall } from 'react-icons/md';
import { AiFillFileImage } from 'react-icons/ai';
function MainArea(){
    return( 
        <div className="Main">
           <div className="Rside">
            <div className="Profile">
             <img src={komal} style={{height:"50px",padding:"1rem"}}/>
             Komal Singh
            </div>
            <div  className="Pro">
                <FaFontAwesomeFlag color="green" fontSize="1.5rem"/>
                <div> Pages</div>
            </div>
            <div  className="Pro">
                <FaMedrt color="blue" fontSize="1.5rem"/>
                 <div>COVID-19 Information Center</div>
            </div>
            <div  className="Pro">
                <FaFacebookMessenger color="green" fontSize="1.5rem"/>
                <div>Messenger Kids</div>
            </div>
            <div  className="Pro">
                <FaUserFriends color="blue" fontSize="1.5rem"/>
                <div>Friends</div>
            </div>
            <div  className="Pro">
                <FaAngleDown color="green" fontSize="1.5rem"/>
                <div>See More</div>
            </div>
            
            <div className="Profiles">
                <img src={hack} style={{height:"30px",padding:"1rem"}}/>React Developer
            </div>
            <div className="Profiles">
                <img src={meanstack} style={{height:"30px",padding:"1rem"}}/>Mean Stack
            </div>
            <div className="Profiles">
                <img src={js} style={{height:"30px",padding:"1rem"}}/>Java Script
            </div>
            <div className="Profiles">
                <img src={hack} style={{height:"30px",padding:"1rem"}}/>React Developer
            </div>
            <div className="Pross">
              <FaAngleDown color="blue" fontSize="2rem"/>
              <div>See More</div>
            </div>
           </div>
           <div className="MainArea">
           <div className="addStory">
            <div className="story">
             <img src={face} style={{height:"60px",width:"50px",borderRadius:"50%"}}/>
             <br></br>
              <br></br>
               <br></br>
                <br></br>
                 Komal 
            </div>
             <div className="story">
             <img src={flower} style={{height:"60px",width:"50px",borderRadius:"50%"}}/>
             <br></br>
               <br></br>
                <br></br>
                 <br></br>
                 Flower
            </div>
             <div className="story">
             <img src={trend} style={{height:"60px",width:"50px",borderRadius:"50%"}}/>
             <br></br>
              <br></br>
               <br></br>
                <br></br>
                 Bhumi
            </div>
             <div className="story">
             <img src={krishna} style={{height:"60px",width:"50px",borderRadius:"50%"}}/>
              <br></br>
               <br></br>
                <br></br>
                 <br></br>
                 Shyam
            </div>
            </div>
            <div className="messege">
                <div className="text">
          <div className="post">
           <img src={face} style={{height:"50px",width:"50px",borderRadius:"50%"}}/>
           <input type="Mind" placeholder="What's on your mind?,Komal!"></input>
          </div>
          <div className="Call">
            <div className="ico">
                <div className="icon">
                    <MdVideoCall fontSize="2rem" color="red"/>
                    <div>LiveVideo</div>
                </div>
                 <div className="icon">
                    <AiFillFileImage fontSize="2rem" color="green"/>
                     <div>Photo/video</div>
                </div>
                 <div className="icon">
                    <FaGrin fontSize="2rem" color="orange"/>
                     <div>Feeling/activity</div>
                </div>
            </div>
          </div>
                </div>
             
           </div>
           </div>
           <div className="Lside">
           <div className="Contact">
             <div className="Contacts">
                Contacts
             
           </div>
           <div className="chaticon">
            <div className="icons">
                <MdVideoCall fontSize="1.6rem"/>
            </div>
            <div className="icons">
                <FaSearch fontSize="1.6rem" />
            </div>
            <div className="icons">
                <MdMoreHoriz fontSize="1.6rem" />
            </div>
            </div>
           </div>
           </div>
           <div className="concise">
            <div className="Profilee">
                <img src={komal} style={{height:"40px",fontSize:"1.5rem"}}/>
                <div>Komal Singh</div>
            </div>  
             <div className="Profilee">
                <img src={i} style={{height:"30px",fontSize:"1.5rem"}}/>
                <div>Kashvi Jhha</div>
            </div>  
            <div className="Profilee">
                <img src={shadow} style={{height:"30px",fontSize:"1.5rem"}}/>
                <div>Aarya Pathak</div>
            </div>  
            <div className="Profilee">
                <img src={sagarRatna} style={{height:"30px",fontSize:"1.5rem"}}/>
                <div>Sagar Ratna</div>
            </div>  
           </div>
        </div>
    )
}
export default MainArea;