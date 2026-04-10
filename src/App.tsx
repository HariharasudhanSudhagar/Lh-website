import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/Home/Home";
import About from "./pages/About/About";
import Collaborate from "./pages/Collaborate/Collaborate";
import Products from "./pages/Products/Products";
import Founder from "./pages/Founder/Founder";
import Blog from "./pages/Blog/Blog";
function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/collaborate" element={<Collaborate />} />
        <Route path="/Products" element={<Products />} />
        <Route path="/founder" element={<Founder />} />
        <Route path="/Blog" element={<Blog />} />


      </Routes>
    </BrowserRouter>
  );
}

export default App;