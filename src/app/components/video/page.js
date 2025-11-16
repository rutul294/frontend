"use client";

import { Mic, MicOff, Video, VideoOff, MessageSquare, Phone, Monitor } from "lucide-react";
import "./video.css";
import { useState, useRef, useEffect } from "react";
import { useRouter } from "next/navigation";

export default function VideoCall() {
  const router = useRouter();
  const [mic, setMic] = useState(true);
  const [camera, setCamera] = useState(true);
  const [isLocalBig, setIsLocalBig] = useState(false);
  const [duration, setDuration] = useState(0);
  const [hasStream, setHasStream] = useState(false);
  
  const localVideoRef = useRef(null);
  const localPreviewRef = useRef(null);
  const remoteVideoRef = useRef(null);
  const remotePreviewRef = useRef(null);
  const localStreamRef = useRef(null);

  // Get user media on mount
  useEffect(() => {
    const getMedia = async () => {
      try {
        const stream = await navigator.mediaDevices.getUserMedia({
          video: { 
            width: { ideal: 1280 }, 
            height: { ideal: 720 },
            facingMode: 'user'
          },
          audio: true
        });
        
        localStreamRef.current = stream;
        setHasStream(true);
      } catch (error) {
        console.error("Error accessing media devices:", error);
        alert("Could not access camera/microphone. Please check permissions.");
      }
    };

    getMedia();

    // Cleanup on unmount
    return () => {
      if (localStreamRef.current) {
        localStreamRef.current.getTracks().forEach(track => track.stop());
      }
    };
  }, []);

  // Duration timer
  useEffect(() => {
    const interval = setInterval(() => {
      setDuration(prev => prev + 1);
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const handleSwap = () => {
    setIsLocalBig(!isLocalBig);
  };

  const handleMicToggle = () => {
    if (localStreamRef.current) {
      const audioTrack = localStreamRef.current.getAudioTracks()[0];
      if (audioTrack) {
        audioTrack.enabled = !mic;
        setMic(!mic);
      }
    }
  };

  const handleCameraToggle = () => {
    if (localStreamRef.current) {
      const videoTrack = localStreamRef.current.getVideoTracks()[0];
      if (videoTrack) {
        const newState = !camera;
        videoTrack.enabled = newState;
        setCamera(newState);
      }
    } else {
      // If no stream, try to get it
      const getMedia = async () => {
        try {
          const stream = await navigator.mediaDevices.getUserMedia({
            video: { 
              width: { ideal: 1280 }, 
              height: { ideal: 720 },
              facingMode: 'user'
            },
            audio: true
          });
          localStreamRef.current = stream;
          setHasStream(true);
          setCamera(true);
          
          // Stream will be assigned by the useEffect that watches hasStream
        } catch (error) {
          console.error("Error accessing camera:", error);
        }
      };
      getMedia();
    }
  };

  const handleEndCall = () => {
    if (localStreamRef.current) {
      localStreamRef.current.getTracks().forEach(track => track.stop());
    }
    router.push('/');
  };

  // Assign stream to video elements when stream is available
  useEffect(() => {
    if (localStreamRef.current && hasStream) {
      const assignStream = () => {
        const stream = localStreamRef.current;
        
        if (localVideoRef.current && stream) {
          localVideoRef.current.srcObject = stream;
          localVideoRef.current.play().catch(err => {
            console.error("Error playing main video:", err);
          });
        }
        if (localPreviewRef.current && stream) {
          localPreviewRef.current.srcObject = stream;
          localPreviewRef.current.play().catch(err => {
            console.error("Error playing preview video:", err);
          });
        }
      };
      
      // Try immediately
      assignStream();
      
      // Retry after a short delay to ensure refs are ready
      const timeout1 = setTimeout(assignStream, 50);
      const timeout2 = setTimeout(assignStream, 200);
      
      return () => {
        clearTimeout(timeout1);
        clearTimeout(timeout2);
      };
    }
  }, [hasStream, isLocalBig]);

  return (
    <div className="call-page">
      {/* MAIN VIDEO AREA */}
      <div className="main-video">
        {/* Big Video - Local when isLocalBig is true */}
        <video
          ref={localVideoRef}
          autoPlay
          playsInline
          muted={true}
          className="video-element"
          style={{ 
            display: isLocalBig && hasStream ? 'block' : 'none',
            zIndex: isLocalBig ? 1 : 0
          }}
        />
        {/* Big Video - Remote when isLocalBig is false */}
        <video
          ref={remoteVideoRef}
          autoPlay
          playsInline
          muted={false}
          className="video-element"
          style={{ 
            display: !isLocalBig ? 'block' : 'none',
            zIndex: !isLocalBig ? 1 : 0
          }}
        />
        
        {/* Fallback content when no video stream */}
        {!hasStream && (
          <div className="doctor-initials">DS</div>
        )}

        {/* Label for big video */}
        <div className="video-label">
          {isLocalBig ? (
            <>
              <strong>You</strong>
            </>
          ) : (
            <>
              <strong>Dr. Priya Sharma</strong>
              <span>General Physician</span>
            </>
          )}
        </div>

        {/* SMALL PREVIEW - Clickable to swap */}
        <div className="user-preview" onClick={handleSwap} style={{ cursor: 'pointer' }}>
          {/* Local video in preview when not big */}
          <video
            ref={localPreviewRef}
            autoPlay
            playsInline
            muted={true}
            className="preview-video"
            style={{ 
              display: !isLocalBig && hasStream ? 'block' : 'none',
              zIndex: !isLocalBig ? 1 : 0
            }}
          />
          {/* Remote video in preview when local is big */}
          <video
            ref={remotePreviewRef}
            autoPlay
            playsInline
            muted={false}
            className="preview-video"
            style={{ 
              display: isLocalBig ? 'block' : 'none',
              zIndex: isLocalBig ? 1 : 0
            }}
          />
          
          {/* Fallback content when no video */}
          {!hasStream && (
            <div className={isLocalBig ? "doctor-initials-small" : "user-circle"}>
              {isLocalBig ? "DS" : "You"}
            </div>
          )}

          {/* Label for small preview */}
          <div className="user-tag">
            {isLocalBig ? "Dr. Priya Sharma" : "You"}
          </div>
        </div>
      </div>

      {/* BOTTOM PANEL */}
      <div className="bottom-bar">
        <div className="duration-box">
          <p>Duration</p>
          <strong>{formatTime(duration)}</strong>
        </div>

        {/* CALL CONTROLS */}
        <div className="controls">
          <button className="ctrl-btn" onClick={handleMicToggle} title={mic ? "Mute" : "Unmute"}>
            {mic ? <Mic size={20} /> : <MicOff size={20} />}
          </button>

          <button className="ctrl-btn" onClick={handleCameraToggle} title={camera ? "Turn off camera" : "Turn on camera"}>
            {camera ? <Video size={20} /> : <VideoOff size={20} />}
          </button>

          <button className="end-btn" onClick={handleEndCall} title="End call">
            <Phone size={20} />
          </button>

          <button className="ctrl-btn" title="Chat">
            <MessageSquare size={20} />
          </button>

          <button className="ctrl-btn" title="Screen share">
            <Monitor size={20} />
          </button>
        </div>

        {/* QUALITY LABEL */}
        <div className="quality-box">
          <p>Video Quality</p>
          <strong className="quality">HD</strong>
        </div>
      </div>

      <p className="secure-text">Your consultation is encrypted and secure</p>
    </div>
  );
}
