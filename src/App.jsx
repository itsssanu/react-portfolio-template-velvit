// import "./App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./Components/velvit/Home";
import ProjectOverview from "./Components/velvit/ProjectOverview";
function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/project/:title" element={<ProjectOverview />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;