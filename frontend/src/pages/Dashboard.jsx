import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "../App.css";

export default function Dashboard() {
  const navigate = useNavigate();

  // cek koneksi backend
  useEffect(() => {
    fetch("http://127.0.0.1:8000/")
      .then(res => res.json())
      .then(data => console.log("Backend:", data))
      .catch(err => console.error(err));
  }, []);

  return (
    <div className="container">
      <h1 className="title">
        Deteksi Penyakit pada Tumbuhan Selada Hijau
      </h1>

      <div className="card">
        <img
          src="/lettuce.jpeg"
          alt="Selada"
          className="image"
        />
      </div>

      <div className="button-group">
        <button className="btn btn-green">
          Scan Tumbuhan
        </button>

        <button
          className="btn btn-blue"
          onClick={() => navigate("/input-photo")}
        >
          Input Photo
        </button>

        <button
          className="btn btn-purple"
          onClick={() => navigate("/input-video")}
        >
          Input Video
        </button>
      </div>
    </div>
  );
}
