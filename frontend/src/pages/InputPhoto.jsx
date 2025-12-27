import { useNavigate } from "react-router-dom";
import { useState } from "react";

export default function InputPhoto() {
  const navigate = useNavigate();
  const [image, setImage] = useState(null);

  const handleImage = (e) => {
    setImage(e.target.files[0]);
  };

  return (
    <div className="container">
      <h1 className="title">
        Deteksi Penyakit pada Tumbuhan Selada Hijau
      </h1>

      <div className="card input-box">
        <input type="file" accept="image/*" onChange={handleImage} />
      </div>

      <button
        className="btn btn-green"
        onClick={() => navigate("/result")}
        disabled={!image}
      >
        Periksa Penyakit
      </button>
    </div>
  );
}
