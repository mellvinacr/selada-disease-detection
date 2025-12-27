import "../App.css";

export default function Result() {
  return (
    <div className="container">
      <h1 className="title">
        Hasil Deteksi Penyakit Selada
      </h1>

      <div style={{ display: "flex", gap: "40px" }}>
        {/* Foto hasil */}
        <div className="card">
          <p>Photo Selada yang dideteksi</p>
        </div>

        {/* Informasi hasil */}
        <div>
          <h3>Informasi Hasil Deteksi</h3>
          <p>Penyakit: -</p>
          <p>Tingkat Keyakinan: -</p>
          <p>Saran Penanganan: -</p>
        </div>
      </div>

      <button className="btn btn-green" style={{ marginTop: "20px" }}>
        Download ZIP hasil informasi
      </button>
    </div>
  );
}
