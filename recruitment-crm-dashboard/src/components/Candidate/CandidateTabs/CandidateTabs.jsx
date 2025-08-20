import React, { useState } from 'react';
import styles from './CandidateTabs.module.css';
import { AssignedJobs } from '../AssignedJobs';

const CandidateTabs = () => {
  const [activeTab, setActiveTab] = useState("assigned-jobs");

  const tabs = [
    { id: "all-details", label: "All Details" },
    { id: "assigned-jobs", label: "Assigned Jobs" },
    { id: "related-emails", label: "Related Emails" },
    { id: "candidate-questions", label: "Candidate Questions" },
    { id: "hotlists", label: "Hotlists" },
    { id: "related-deals", label: "Related Deals" },
    { id: "contacts-pitched", label: "Contact(s) Pitched" }
  ];

  return (
    <div className={styles.candidateTabs}>
      <div className={styles.tabsHeader}>
        {tabs.map((tab) => (
          <button 
            key={tab.id}
            className={`${styles.tab} ${activeTab === tab.id ? styles.activeTab : ""}`}
            onClick={() => setActiveTab(tab.id)}
          >
            {tab.label}
          </button>
        ))}
      </div>

      <div className={styles.tabContent}>
        {activeTab === "assigned-jobs" && <AssignedJobs />}
        
        {activeTab === "all-details" && (
          <div className={styles.placeholder}>
            <p>All Details content will go here...</p>
          </div>
        )}
        
        {activeTab === "related-emails" && (
          <div className={styles.placeholder}>
            <p>Related Emails content will go here...</p>
          </div>
        )}
        
        {activeTab === "candidate-questions" && (
          <div className={styles.placeholder}>
            <p>Candidate Questions content will go here...</p>
          </div>
        )}
        
        {activeTab === "hotlists" && (
          <div className={styles.placeholder}>
            <p>Hotlists content will go here...</p>
          </div>
        )}
        
        {activeTab === "related-deals" && (
          <div className={styles.placeholder}>
            <p>Related Deals content will go here...</p>
          </div>
        )}
        
        {activeTab === "contacts-pitched" && (
          <div className={styles.placeholder}>
            <p>Contact(s) Pitched content will go here...</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default CandidateTabs;