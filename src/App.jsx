import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import CursorTrail from "./components/CursorTrail";

function App() {
  return (
    <BrowserRouter>
      <CursorTrail />

      <Routes>
        <Route path="/" element={<Home />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;