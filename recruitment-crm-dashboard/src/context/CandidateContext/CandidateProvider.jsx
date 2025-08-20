// ======================================
// Update src/context/CandidateContext/CandidateProvider.jsx
// ======================================

import React, { useReducer } from 'react';
import CandidateContext, { useCandidateContext } from './CandidateContext';
import { candidateData, assignedJobsData, notesData } from '../../services/mockData';

const candidateReducer = (state, action) => {
  switch (action.type) {
    case 'UPDATE_CANDIDATE':
      return {
        ...state,
        candidate: { ...state.candidate, ...action.payload }
      };
    case 'SET_EDITING':
      return {
        ...state,
        isEditing: action.payload
      };
    case 'SET_ACTIVE_TAB':
      return {
        ...state,
        activeTab: action.payload
      };
    case 'SET_ACTIVE_SIDEBAR_TAB':
      return {
        ...state,
        activeSidebarTab: action.payload
      };
    default:
      return state;
  }
};

const initialState = {
  candidate: candidateData,
  assignedJobs: assignedJobsData,
  notes: notesData,
  isEditing: false,
  activeTab: 'Assigned Jobs', // Default to Assigned Jobs to match Figma
  activeSidebarTab: 'All'
};

export const CandidateProvider = ({ children }) => {
  const [state, dispatch] = useReducer(candidateReducer, initialState);

  const updateCandidate = (updates) => {
    dispatch({ type: 'UPDATE_CANDIDATE', payload: updates });
  };

  const setEditing = (isEditing) => {
    dispatch({ type: 'SET_EDITING', payload: isEditing });
  };

  const setActiveTab = (tab) => {
    dispatch({ type: 'SET_ACTIVE_TAB', payload: tab });
  };

  const setActiveSidebarTab = (tab) => {
    dispatch({ type: 'SET_ACTIVE_SIDEBAR_TAB', payload: tab });
  };

  const value = {
    ...state,
    updateCandidate,
    setEditing,
    setActiveTab,
    setActiveSidebarTab
  };

  return (
    <CandidateContext.Provider value={value}>
      {children}
    </CandidateContext.Provider>
  );
};

// Export the hook as well
export { useCandidateContext };