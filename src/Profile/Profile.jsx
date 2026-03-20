import React from "react";
import "./Profile.css";
import hack from "../assets/hack.jpg.jpeg";
import flower from "../assets/flower.jpeg";
import{Link} from 'react-router-dom';
function Profile() {
  return (
<>
      <div className="topbar">
        <div className="topbar-left">
          <div className="fb-logo">f</div>
          <div className="search-box">Search Facebook</div>
        </div>

        <div className="topbar-center">
         <div className="nav-icon active"> <Link to="/HeaderArea">🏠</Link></div>
          <div className="nav-icon"><Link to="/Users">👥</Link></div>
          <div className="nav-icon">🎮</div>
        </div>

        <div className="topbar-right">
          <button className="friends-btn">Find friends</button>
          <div className="small-icon">☰</div>
          <div className="small-icon"><Link to="/Messege">💬</Link></div>
          <div className="small-icon"><Link to="/Notify">🔔</Link></div>
          <div className="small-icon">👤</div>
        </div>
      </div>


      <div className="page">
        <div className="profile-page">
          <div className="cover-section">
            <img src={flower} alt="cover" className="cover-photo" />
            <button className="cover-btn">📷 Add Cover Photo</button>
          </div>

          <div className="profile-section">
            <div className="profile-left">
              <div className="profile-image-box">
                <img
                  src={hack}
                  
                  className="profile-photo"
                />
              </div>

              <div className="profile-info">
                <h2>Logic Legends</h2>
              </div>
            </div>

            <div className="profile-actions">
              <button className="story-btn">+ Add to story</button>
              <button className="edit-btn"> ✏️ Edit profile</button>
            </div>
          </div>



          <div className="suggestion-section">
            <div className="suggestion-header">
              <h3>People you may know</h3>
              <span>See all</span>
            </div>

            <div className="suggestion-row">
              <div className="friend-card">
                <div className="remove-btn">×</div>
                <img
                  src={flower}
                  className="friend-img"
                />
                <h4>Priya Shukla</h4>
                <button className="add-friend-btn">Add friend</button>
              </div>

              <div className="friend-card">
                <div className="remove-btn">×</div>
                <img
                  src={flower}
                  className="friend-img"
                />
                <h4>Suraj Rathod</h4>
                <button className="add-friend-btn">Add friend</button>
              </div>

              <div className="friend-card">
                <div className="remove-btn">×</div>
                <img
                  src={flower}
                  className="friend-img"
                />
                <h4>Vikash Singh</h4>
                <button className="add-friend-btn">Add friend</button>
              </div>

              <div className="friend-card">
                <div className="remove-btn">×</div>
                <img
                  src={flower}
                  alt="friend"
                  className="friend-img"
                />
                <h4>Aj Ajay Patel</h4>
                <button className="add-friend-btn">Add friend</button>
              </div>
              <div className="friend-card">
                <div className="remove-btn">×</div>
                <img
                  src={flower}
                  className="friend-img"
                />
                <h4>Shivam Vishwak</h4>
                <button className="add-friend-btn">Add friend</button>
              </div>
              <div className="friend-card">
                <div className="remove-btn">×</div>
                <img
                  src={flower}
                  className="friend-img"
                />
                <h4>Sun Kumar</h4>
                <button className="add-friend-btn">Add friend</button>
              </div>
            </div>


            <div className="content-section">
  <div className="content-left">
    <div className="intro-box">
      <h3>Intro</h3>
      <button>Add Bio</button>
      <button>Edit details</button>
      <button>Add Featured</button>
    </div>

    <div className="photos-box">
      <div className="box-header">
        <h3>Photos</h3>
        <span>See All Photos</span>
      </div>
    </div>

    <div className="friends-box">
      <div className="box-header">
        <h3>Friends</h3>
        <span>See all friends</span>
      </div>
    </div>
  </div>

  <div className="content-right">
    <div className="mind-box">
      <div className="mind-top">What's on your mind?</div>

      <div className="mind-actions">
        <span>🎥 Live video</span>
        <span>🖼 Photo/video</span>
        <span>🚩 Life update</span>
      </div>
    </div>

    <div className="posts-box">
      <div className="posts-header">
        <h3>Posts</h3>

        <div className="post-buttons">
          <button> Filters</button>
          <button>Manage posts</button>
        </div>
      </div>

      <div className="post-view">
        <span>☰ List view</span>
        <span>▦ Grid view</span>
      </div>

      <div className="single-post">
        <h4>Logic legends</h4>
        <p>Born on 17 April 2007</p>

        <div className="post-actions">
          <span>👍 Like</span>
          <span>💬 Comment</span>
          <span>↗️ Share</span>
        </div>
      </div>
    </div>
  </div>
</div>
          </div>
        </div>
      </div>
    </>
  );
}

export default Profile;