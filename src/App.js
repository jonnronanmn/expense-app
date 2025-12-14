import { BrowserRouter, Routes, Route } from "react-router-dom";
import AppNavbar from "./components/NavBarComponent";
import Footer from "./components/FooterComponent";
import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";

function App() {
  return (
    <BrowserRouter>
      <AppNavbar /> {/* Navbar always at the top */}
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
      </Routes>
      <Footer /> {/* Footer always at the bottom */}
    </BrowserRouter>
  );
}
export default App;
