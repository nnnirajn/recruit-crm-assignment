import React, { createContext, useContext } from 'react';

const CandidateContext = createContext();

export const useCandidateContext = () => {
  const context = useContext(CandidateContext);
  if (!context) {
    throw new Error('useCandidateContext must be used within a CandidateProvider');
  }
  return context;
};

export { CandidateContext };
export default CandidateContext;