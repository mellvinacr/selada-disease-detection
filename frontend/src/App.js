import { BrowserRouter, Routes, Route } from "react-router-dom";
import Dashboard from "./pages/Dashboard";
import InputPhoto from "./pages/InputPhoto";
import InputVideo from "./pages/InputVideo";
import Result from "./pages/Result";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/input-photo" element={<InputPhoto />} />
        <Route path="/input-video" element={<InputVideo />} />
        <Route path="/result" element={<Result />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
