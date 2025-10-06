import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import Home from "./Home";
import Book from "./Book";
import Team from "./Team";
import Contact from "./Contact";

function App() {
  return (
    <BrowserRouter>
      <header className="p-3 bg-dark text-white">
        <div className="container">
          <ul className="nav col-12 col-md-auto mb-2 justify-content-center mb-md-0">
            <li><Link to="/home" className="nav-link px-2 text-white">Home</Link></li>
            <li><Link to="/book" className="nav-link px-2 text-white">Book</Link></li>
            <li><Link to="/team" className="nav-link px-2 text-white">Team</Link></li>
            <li><Link to="/contact" className="nav-link px-2 text-white">Contact</Link></li>
          </ul>
        </div>
      </header>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/home" element={<Home />} />
        <Route path="/book" element={<Book />} />
        <Route path="/team" element={<Team />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
