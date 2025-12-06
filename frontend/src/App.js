import "./App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import ScrollDemo from "./pages/ScrollDemo";

function App() {
  return (
    <div className="App">
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/scroll-demo" element={<ScrollDemo />} />
        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;
