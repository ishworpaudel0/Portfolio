import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import Home from './pages/Home';
import About from './pages/About';
import Contact from './pages/Contact';
import './App.css'
function App() {
  return (
    <Router>
      <nav className='navbar'>
        <Link to="/" style={{ margin: '0 10px' }}><button className='Home-button'>Home</button></Link>
        <Link to="/about" style={{ margin: '0 10px' }}><button className='About-button'>About</button></Link>
        <Link to="/contact" style={{ margin: '0 10px' }}><button className='Contact-button'>Contact</button></Link>
      </nav>

      <div className='Routes'>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;