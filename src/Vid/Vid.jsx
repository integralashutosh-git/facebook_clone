import React from "react";
import {useState} from "react";
import "./Vid.css";
import v1 from "../assets/u1.mp4";
import v2 from "../assets/u2.mp4";
import v3 from "../assets/u3.mp4";

function Vid() {

  const videos = [
    { id: 1, src: v1, user: "Aarya Pathak", views: 1200 },
    { id: 2, src: v2, user: "Khushi Singh", views: 980 },
    { id: 3, src: v3, user: "Rahul Verma", views: 1500 },
  ];

  const [likes, setLikes] = useState([10, 20, 30]);
  const [comments, setComments] = useState(["", "", ""]);

  const handleLike = (index) => {
    const newLikes = [...likes];
    newLikes[index]++;
    setLikes(newLikes);
  };

  const handleComment = (index, value) => {
    const newComments = [...comments];
    newComments[index] = value;
    setComments(newComments);
  };

  return (
    <div className="Vid">

      {videos.map((video, index) => (
        <div className="video-card" key={video.id}>

          <video src={video.src} controls className="video-player" />

          <p className="username"><b>{video.user}</b></p>

          <div className="actions">
            <span onClick={() => handleLike(index)}>❤️ {likes[index]}</span>
            <span>💬35</span>
            <span>👁️ {video.views}</span>
          </div>

          <input
          className="inn"
            type="text"
            placeholder="Add a comment..."
            value={comments[index]}
            onChange={(e) => handleComment(index, e.target.value)}
          />

        </div>
      ))}
    </div>
  );
}

export default Vid;