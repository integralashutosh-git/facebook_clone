import React from "react";
import "./Messege.css";
import homee from "../assets/homee.jpeg";
import trend from "../assets/trend.jpeg";
import i from "../assets/i.jpg";
function Messege() {
  return (
    <div className="messenger">
      
      {/* Left Sidebar */}
      <div className="messenger-left">
        <h2>Chats</h2>

        <div className="chat-user">
          <img src={homee} alt="" />
          <span>Pratha Yadav</span>
        </div>

        <div className="chat-user">
          <img src={trend} alt="" />
          <span>Kashvi Jha</span>
        </div>

        <div className="chat-user">
          <img src={i} alt="" />
          <span>Aarya Pathak</span>
        </div>
      </div>

      {/* Chat Area */}
      <div className="messenger-center">
        <div className="chat-header">
          <h3>Ruchika Rathore</h3>
        </div>

        <div className="chat-body">
          <p className="message received">Hello 👋</p>
          <p className="message sent">Hi 😊</p>
        </div>

        <div className="chat-input">
          <input type="text" placeholder="Type a message..." />
          <button>Send</button>
        </div>
      </div>

      {/* Right Info */}
      <div className="messenger-right">
        <h3>Chat Info</h3>
        <p>Name: Logic Legends</p>
        <p>Status: Online</p>
      </div>

    </div>
    );
}
export default Messege;