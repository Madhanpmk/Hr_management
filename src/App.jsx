import { useState } from 'react';
import Sidebar from './components/Sidebar';
import TopBar from './components/TopBar';
import EmployeePage from './components/EmployeePage';
import './App.css';

function App() {
  const [activeNav, setActiveNav] = useState('employees');

  return (
    <div className="app-layout" id="app-layout">
      <Sidebar activeItem={activeNav} onItemClick={setActiveNav} />
      <div className="main-wrapper">
        <TopBar />
        <main className="main-content">
          <EmployeePage />
        </main>
      </div>
    </div>
  );
}

export default App;




