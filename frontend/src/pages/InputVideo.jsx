import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../App.css";

export default function InputVideo() {
  const [video, setVideo] = useState(null);
  const navigate = useNavigate();

  const handleVideoChange = (e) => {
    setVideo(e.target.files[0]);
  };

  return (
    <div className="container">
      <h1 className="title">Input Video Selada</h1>

      <div className="card">
        {video ? (
          <video
            src={URL.createObjectURL(video)}
            controls
            width="400"
          />
        ) : (
          <p>Upload video selada (.mp4)</p>
        )}
      </div>

      <input
        type="file"
        accept="video/*"
        onChange={handleVideoChange}
      />

      <div className="button-group">
        <button
          className="btn btn-green"
          disabled={!video}
          onClick={() => navigate("/result")}
        >
          Proses Deteksi
        </button>
      </div>
    </div>
  );
}
