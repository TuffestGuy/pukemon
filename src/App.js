import logo from './logo.svg';
import './App.css';

function App() {
  return (
    <div
      className="App"
      style={{
        backgroundImage: "url('/battle.png')", // Absolute path from public folder
        backgroundAttachment: 'fixed',          // Makes background not scroll with content
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        minHeight: '100vh'
      }}
    >
      <img src={'./gengar.png'} alt="Gengar" className="Gengar" />
      <img src={'./arceus.png'} alt="Arceus" className="Arceus" />
    </div>
  );
}

export default App;