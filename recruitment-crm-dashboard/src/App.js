import React from 'react';
import './App.css';
import { AppProvider } from './context/AppContext';
import { CandidateProvider } from './context/CandidateContext';
import { CandidateDetailPage } from './pages';

function App() {
  return (
    <AppProvider>
      <CandidateProvider>
        <div className="App">
          <CandidateDetailPage />
        </div>
      </CandidateProvider>
    </AppProvider>
  );
}

export default App;