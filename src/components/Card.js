import React, { useState, useRef } from 'react';
import './Card.css';
import html2canvas from 'html2canvas';
import profilePic from '../Screenshot From 2025-08-07 12-31-46.png';

function Card() {
  const [username, setUsername] = useState('@mrsivakona');
  const [profession, setProfession] = useState('Software Engineer');
  const [profilePicUrl, setProfilePicUrl] = useState('');
  const [followers, setFollowers] = useState(0);
  const [following, setFollowing] = useState(0);
  const cardFrontRef = useRef();

  const handleDownload = () => {
    html2canvas(cardFrontRef.current).then(canvas => {
      const link = document.createElement('a');
      link.download = 'profile-card.png';
      link.href = canvas.toDataURL();
      link.click();
    });
  };

  return (
    <div className="card-generator">
      <div className="inputs">
        <input
          type="text"
          placeholder="Username (e.g. @username)"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
        />
        <input
          type="text"
          placeholder="Profession"
          value={profession}
          onChange={(e) => setProfession(e.target.value)}
        />
        <input
          type="url"
          placeholder="Profile Picture URL"
          value={profilePicUrl}
          onChange={(e) => setProfilePicUrl(e.target.value)}
        />
        <input
          type="number"
          placeholder="Followers"
          value={followers}
          onChange={(e) => setFollowers(e.target.value)}
        />
        <input
          type="number"
          placeholder="Following"
          value={following}
          onChange={(e) => setFollowing(e.target.value)}
        />
        <button onClick={handleDownload}>Download Card</button>
      </div>
      <div className="card-container">
        <div className="card">
          <div className="card-front" ref={cardFrontRef}>
            <div className="card-header">
              <img src={profilePicUrl || profilePic} alt="Profile" className="profile-pic" />
              <div className="user-info">
                <h2 className="username">{username}</h2>
                <p className="profession">{profession}</p>
              </div>
            </div>
            <div className="card-stats">
              <div className="stat">
                <span className="count">{followers}</span>
                <span className="label">Followers</span>
              </div>
              <div className="stat">
                <span className="count">{following}</span>
                <span className="label">Following</span>
              </div>
            </div>
          </div>
          <div className="card-back">
            <div className="confetti"></div>
            <div className="confetti"></div>
            <div className="confetti"></div>
            <div className="confetti"></div>
            <div className="confetti"></div>
            <div className="confetti"></div>
            <div className="confetti"></div>
            <div className="confetti"></div>
            <div className="confetti"></div>
            <h2>Let's Connect</h2>
            <p>Feel free to reach out!</p>
            <p>Happy Dussehra!</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Card;
