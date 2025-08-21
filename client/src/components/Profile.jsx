import React, { useState, useEffect } from 'react';
import { Camera, Upload, User } from 'lucide-react';
import { useToast } from '../hooks/use-toast';
import { useAuth } from '../context/AuthContext';
import '../style/profile.css';
import {  useNavigate } from "react-router-dom";

const ProfilePage = () => {
  const { toast } = useToast();
  const { user } = useAuth();
  const [timezone, setTimezone] = useState('');
  const [profile, setProfile] = useState({
    vibePlaylist: '',
    techStack: '',
    learningFocus: '',
    funfact:'',
    photo: null,
    aestheticImages: Array(6).fill(null)
  });
  const navigate = useNavigate();
  useEffect(() => {
    setTimezone(Intl.DateTimeFormat().resolvedOptions().timeZone);
  }, []);

  const handleInputChange = (field, value) => {
    setProfile(prev => ({ ...prev, [field]: value }));
  };

  const handlePhotoUpload = (event) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        setProfile(prev => ({ ...prev, photo: e.target?.result }));
      };
      reader.readAsDataURL(file);
      toast({ title: "Photo uploaded", description: "Your profile photo has been updated." });
    }
  };

  const handleAestheticImageUpload = (index, event) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        const newImages = [...profile.aestheticImages];
        newImages[index] = e.target?.result;
        setProfile(prev => ({ ...prev, aestheticImages: newImages }));
      };
      reader.readAsDataURL(file);
      toast({ title: "Image uploaded", description: `Aesthetic image ${index + 1} has been added.` });
    }
  };

  const handleSaveProfile = async () => {
    try {
      const response = await fetch(`${import.meta.env.VITE_API_URL || "http://localhost:5005"}/api/users/profile/update`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${user?.token}`, 
        },
        body: JSON.stringify(profile),
      });

      const data = await response.json();
      if (response.ok) {
        toast({
          title: "Saved",
          description: "Your profile has been updated.",
        });
      } else {
        toast({
          title: "Error",
          description: data.message || "Failed to save profile.",
        });
      }
    } catch (error) {
      console.error("Save error:", error);
      toast({
        title: "Error",
        description: "Something went wrong while saving your profile.",
      });
    }
  };


  const handlenavigate= ()=>{
     navigate("/dashboard");

  }

  return (
    <div className="profile-container">
      <div className="book-wrapper">
        <div className="book-spine"></div>
        <div className="book-pages">
          <div className="book-content">
            <div className="left-page">
              <div className="page-content">
                <div className="header-section">
                  <div className="header-subtitle">about you</div>
                  <h1 className="header-title">THE<br />MATRIX</h1>
                  <div className="header-divider"></div>
                  <div className="header-description">{user?.name || 'The Coder'}</div>
                  <div className="header-divider"></div>
                </div>
                <div className="photo-section">
                  <div className="photo-container">
                    {user?.avatar ? (
                      <img src={user.avatar} alt="Avatar" className="profile-photo" />
                    ) : (
                      <div className="photo-placeholder"><User className="photo-icon" /></div>
                    )}
                    <input type="file" accept="image/*" onChange={handlePhotoUpload} className="photo-input" />
                    <div className="camera-icon"><Camera className="camera" /></div>
                  </div>
                </div>
                <div className="form-fields">
                  <div className="form-field">
                    <label className="field-label">ABOUT</label>
                    <div className="field-container">
                      <input value={user?.about || ''} disabled className="field-input" />
                    </div>
                  </div>
                  <div className="form-field">
                    <label className="field-label">VIBE PLAYLIST (Spotify)</label>
                    <div className="field-container">
                      <input value={profile.vibePlaylist} onChange={(e) => handleInputChange('vibePlaylist', e.target.value)} className="field-input" placeholder="Spotify embed link" />
                    </div>
                    {profile.vibePlaylist && (
                      <iframe
                        src={profile.vibePlaylist}
                        width="100%"
                        height="80"
                        frameBorder="0"
                        allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
                        loading="lazy"
                        title="Spotify Playlist"
                      ></iframe>
                    )}
                  </div>
                  <div className="form-field">
                    <label className="field-label">A FUN FACT ABOUT ME IS</label>
                    <div className="field-container">
                      <input value={profile.funfact} onChange={(e) => handleInputChange('funfact', e.target.value)} className="field-input" placeholder="Go on spill the tea for the world" />
                    </div>
                  </div>
                  
                  <div className="form-field">
                    <label className="field-label">TECH STACK</label>
                    <div className="field-container">
                      <input value={profile.techStack} onChange={(e) => handleInputChange('techStack', e.target.value)} className="field-input" placeholder="React, Node, etc" />
                    </div>
                  </div>
                 
                  <div className="form-field">
                    <label className="field-label">LEARNING FOCUS</label>
                    <div className="field-container">
                      <input value={profile.learningFocus} onChange={(e) => handleInputChange('learningFocus', e.target.value)} className="field-input" placeholder="e.g., DSA, ML, Web" />
                    </div>
                  </div>
                </div>
                <div className="swatch-section">
                  <div className="swatch-label">TIMEZONE</div>
                  <div className="swatch-description">{timezone}</div>
                </div>
              </div>
            </div>
            <div className="right-page">
              <div className="page-content">
                <div className="aesthetic-header">
                  <div className="aesthetic-subtitle">IDENTIFICATIONS AS OF LATE</div>
                  <div className="aesthetic-number">5</div>
                </div>
                <div className="aesthetic-grid">
                  {profile.aestheticImages.map((image, index) => (
                    <div key={index} className="aesthetic-item">
                      <div className="aesthetic-container">
                        {image ? (
                          <img src={image} alt={`Aesthetic ${index + 1}`} className="aesthetic-image" />
                        ) : (
                          <div className="aesthetic-placeholder">
                            <Upload className="upload-icon" />
                          </div>
                        )}
                        <input
                          type="file"
                          accept="image/*"
                          onChange={(e) => handleAestheticImageUpload(index, e)}
                          className="aesthetic-input"
                        />
                      </div>
                      {image && (
                        <div className="stamp-decoration">
                          <div className="stamp-dot"></div>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
                <div className="stamp-decorations">
                  <div className="stamp-wrapper">
                    <div className="stamp special-delivery" onClick={handleSaveProfile} style={{ cursor: 'pointer' }}>
                      <div className="stamp-text">SAVE CHANGES</div>
                    </div>
                  </div>
                  <div className="stamp-wrapper">
                    <div className="stamp vintage-aesthetic" onClick={handlenavigate} style={{ cursor: 'pointer' }}>
                      <div className="stamp-text">BACK TO DASHBOARD</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="binding-hole binding-hole-1"></div>
          <div className="binding-hole binding-hole-2"></div>
          <div className="binding-hole binding-hole-3"></div>
        </div>
      </div>
    </div>
  );
};

export default ProfilePage;