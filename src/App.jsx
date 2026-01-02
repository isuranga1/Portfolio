import React, { useState } from 'react';
import NavBar from './components/Navigation/NavBar';
import Stub from './components/Personas/Stub';
import Academic from './components/Personas/Academic/Academic';
import TechContestant from './components/Personas/TechContestant/TechContestant';
import Volunteer from './components/Personas/Volunteer/Volunteer';
import Scout from './components/Personas/Scout/Scout';
import Employee from './components/Personas/Employee/Employee';
import Traveller from './components/Personas/Traveller/Traveller';
import Freelancer from './components/Personas/Freelancer/Freelancer';
import Entrepreneur from './components/Personas/Entrepreneur/Entrepreneur';
import Musician from './components/Personas/Musician/Musician';

function App() {
  const [currentPersona, setCurrentPersona] = useState('Academic');

  // Modular rendering logic
  const renderPersona = () => {
    switch (currentPersona) {
      case 'Academic':
        return <Academic />;
      case 'Tech Contestant':
        return <TechContestant />;
      case 'Volunteer':
        return <Volunteer />;
      case 'Scout':
        return <Scout />;
      case 'Employee':
        return <Employee />;
      case 'Traveller':
        return <Traveller />;
      case 'Free Lancer':
        return <Freelancer />;
      case 'Entrepreneur':
        return <Entrepreneur />;
      case 'Musician':
        return <Musician />;
      default:
        return <Stub name="Unknown" />;
    }
  };

  return (
    <>
      <NavBar currentPersona={currentPersona} setPersona={setCurrentPersona} />
      <main style={{ flex: 1, position: 'relative', width: '100%', overflow: 'hidden' }}>
        {renderPersona()}
      </main>
    </>
  );
}

export default App;
