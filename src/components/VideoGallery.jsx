import { useState } from 'react';
import './VideoGallery.css';

const VideoGallery = () => {
  const [selectedVideo, setSelectedVideo] = useState(null);
  
  const videos = [
    {
      id: 1,
      title: 'Cinematic Travel Film',
      description: '4K travel documentary with drone shots and cinematic color grading',
      duration: '3:45',
      thumbnail: 'https://images.unsplash.com/photo-1519681393784-d120267933ba?w=800',
      category: 'Travel'
    },
    {
      id: 2,
      title: 'Wedding Highlights',
      description: 'Beautiful wedding ceremony edit with emotional storytelling',
      duration: '5:20',
      thumbnail: 'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?w-800',
      category: 'Wedding'
    },
    {
      id: 3,
      title: 'Product Promo',
      description: 'Product promotional video with motion graphics and animations',
      duration: '2:15',
      thumbnail: 'https://images.unsplash.com/photo-1493711662062-fa541adb3fc8?w=800',
      category: 'Commercial'
    },
    {
      id: 4,
      title: 'Music Video Edit',
      description: 'Music video with creative transitions and visual effects',
      duration: '4:30',
      thumbnail: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=800',
      category: 'Music'
    },
    {
      id: 5,
      title: 'Corporate Documentary',
      description: 'Company documentary with interviews and b-roll footage',
      duration: '8:45',
      thumbnail: 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=800',
      category: 'Corporate'
    },
    {
      id: 6,
      title: 'Short Film',
      description: 'Narrative short film with professional color grading',
      duration: '12:30',
      thumbnail: 'https://images.unsplash.com/photo-1489599809516-9827b6d1cf13?w=800',
      category: 'Film'
    },
  ];

  return (
    <section className="section video-gallery">
      <div className="container">
        <h2 className="section-title fade-in">Video Gallery</h2>
        <p className="section-subtitle fade-in">
          Check out my latest video editing and videography projects
        </p>
        
        <div className="upload-section fade-in">
          <div className="upload-container">
            <div className="upload-icon">+</div>
            <h3 className="upload-title">Upload Your Videos</h3>
            <p className="upload-description">
              Upload and showcase your video projects here. Support for multiple formats.
            </p>
            <button className="upload-btn">Upload Video</button>
            <input type="file" accept="video/*" className="file-input" />
          </div>
        </div>
        
        <div className="video-grid">
          {videos.map((video, index) => (
            <div 
              key={video.id} 
              className="video-card fade-in"
              style={{animationDelay: `${index * 0.1}s`}}
              onClick={() => setSelectedVideo(video)}
            >
              <div className="video-thumbnail">
                <div className="thumbnail-overlay">
                  <div className="play-button">
                    <div className="play-triangle"></div>
                  </div>
                  <span className="video-duration">{video.duration}</span>
                </div>
                <div className="video-category">{video.category}</div>
              </div>
              
              <div className="video-info">
                <h3 className="video-title">{video.title}</h3>
                <p className="video-description">{video.description}</p>
                
                <div className="video-actions">
                  <button className="action-btn">
                    <span className="action-icon">▶</span>
                    Play
                  </button>
                  <button className="action-btn">
                    <span className="action-icon">⬇</span>
                    Download
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
        
        {selectedVideo && (
          <div className="video-modal" onClick={() => setSelectedVideo(null)}>
            <div className="modal-content" onClick={e => e.stopPropagation()}>
              <button className="close-modal" onClick={() => setSelectedVideo(null)}>×</button>
              <div className="video-player">
                <div className="player-placeholder">
                  <div className="play-large">
                    <div className="play-triangle-large"></div>
                  </div>
                  <p className="player-text">Playing: {selectedVideo.title}</p>
                </div>
              </div>
              <div className="modal-info">
                <h3>{selectedVideo.title}</h3>
                <p>{selectedVideo.description}</p>
                <div className="video-stats">
                  <span>Duration: {selectedVideo.duration}</span>
                  <span>Category: {selectedVideo.category}</span>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default VideoGallery;