import React from 'react';
import styles from './CandidateDetailPage.module.css';
import { MainLayout } from '../../components/Layout';
import { CandidateProfile } from '../../components/Candidate';
import NotesAndCalls from '../../components/Candidate/NotesAndCalls';

const CandidateDetailPage = () => {
  return (
    <MainLayout>
      <div className={styles.pageLayout}>
        <div className={styles.mainContent}>
          <CandidateProfile />
        </div>
        <div className={styles.notesSection}>
          <NotesAndCalls />
        </div>
      </div>
    </MainLayout>
  );
};

export default CandidateDetailPage;