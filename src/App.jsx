import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import Layout from "./pages/Layout";
import Frame from "./pages/Frame";
import Photobooth from "./pages/Photobooth";
import Result from "./pages/Result";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/Layout" element={<Layout />} />
        <Route path="/frame" element={<Frame />} />
        <Route path="/photobooth" element={<Photobooth />} />
        <Route path="/result" element={<Result />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;