// App.jsx
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import { useState } from 'react';

// Home Page
function Home() {
  return (
    <div>
      <h1>Home Page</h1>
      <p>Welcome to our little React Router demo!</p>
    </div>
  );
}

// About Page
function About() {
  return (
    <div>
      <h1>About Page</h1>
      <p>This page tells you about the app.</p>
    </div>
  );
}

// Clicking Page
function Clicking() {
  const [count, setCount] = useState(0);
  return (
    <div>
      <h1>Clicking Page</h1>
      <button onClick={() => setCount(c => c + 1)}>
        Click me ({count})
      </button>
    </div>
  );
}

// Navbar Component
function Navbar() {
  return (
    <nav style={{ marginBottom: '20px' }}>
      <Link to="/" style={{ marginRight: '10px' }}>Home</Link>
      <Link to="/about" style={{ marginRight: '10px' }}>About</Link>
      <Link to="/clicking">Clicking</Link>
    </nav>
  );
}

// App Component
export default function App() {
  return (
    <Router>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/clicking" element={<Clicking />} />
      </Routes>
    </Router>
  );
}
