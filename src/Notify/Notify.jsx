import React from "react";
import "./Notify.css";
import meanstack from "../assets/meanstack.jpg.jpeg";
import i from "../assets/i.jpg";
import sagarRatna from "../assets/sagarRatna.jpg";
import js from "../assets/js.jpg.jpeg";
import flower2 from "../assets/flower2.jpeg";
import cat from "../assets/cat.jpeg";
import hack from "../assets/hack.jpg.jpeg";
import graduate from "../assets/graduate.jpg";
function Notify() {
    return (
<div className="notification">

      {/* 🔵 Header */}
      <div className="notification-header">
        <h2>Notifications</h2>
      </div>

      {/* 🔽 Notification List */}
      <div className="notification-list">

        <div className="notification-item">
          <img src={i} alt="" />
          <p><b>Aarya Pathak</b> liked your post</p>
          <span>2 min ago</span>
        </div>

        <div className="notification-item">
          <img src={sagarRatna} alt="" />
          <p><b>Aashu Singh</b> commented on your photo</p>
          <span>5 min ago</span>
        </div>

        <div className="notification-item">
          <img src={js} alt="" />
          <p><b>Khushi Singh</b> sent you a friend request</p>
          <span>10 min ago</span>
        </div>

        <div className="notification-item">
          <img src={meanstack} alt="" />
          <p><b>Rahul Verma</b> shared your post</p>
          <span>20 min ago</span>
        </div>

      </div>
      <div className="Rightpost">
      <h3>Recent Posts</h3>

      <div className="pos">
        <img src={flower2} />
        <p><b>Aarya Pathak</b> shared a photo</p>
      </div>

      <div className="pos">
        <img src={hack} alt="pos" />
        <p><b>Aashu Singh</b> uploaded a new post</p>
      </div>

      <div className="pos">
        <img src={cat} alt="pos" />
        <p><b>Khushi Singh</b> posted an update</p>
      </div>

      <div className="pos">
        <img src={graduate} alt="pos" />
        <p><b>Rahul Verma</b> shared something</p>
      </div>
    </div>

    </div>
    );
}
export default Notify;