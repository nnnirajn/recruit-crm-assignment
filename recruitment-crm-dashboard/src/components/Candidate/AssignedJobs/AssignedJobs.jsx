import React from 'react';
import styles from './AssignedJobs.module.css';
import { Icon } from '../../common';
import { useCandidateContext } from '../../../context';

const AssignedJobs = () => {
  const { assignedJobs } = useCandidateContext();

  return (
    <div className={styles.assignedJobs}>
      {/* Jobs Header */}
      <div className={styles.jobsHeader}>
        <h3 className={styles.jobsTitle}>Assigned Job to William Sample</h3>
        <div className={styles.jobsActions}>
          <button className={styles.assignButton}>Assign To Job</button>
          <button className={styles.viewAllButton}>View All Assigned Jobs</button>
        </div>
      </div>
      
      {/* Job Cards - 5 Column Layout */}
      <div className={styles.jobCards}>
        {assignedJobs.map((job) => (
          <div key={job.id} className={styles.jobCard}>
            {/* Column 1: Avatar + Job Info */}
            <div className={styles.jobCardLeft}>
              <div className={styles.jobAvatar}>
                {job.avatar}
              </div>
              <div className={styles.jobInfo}>
                <h4 className={styles.jobTitle}>{job.title}</h4>
                <p className={styles.jobCompany}>{job.company}</p>
              </div>
            </div>
            
            {/* Column 2: User Info */}
            <div className={styles.jobCardCenterLeft}>
              <div className={styles.jobMetaItem}>
                <Icon name="bx-user" size={14} style={{ color: "#495057" }} />
                <span>{job.assignedBy}</span>
              </div>
              <div className={styles.jobMetaItem}>
                <Icon name="bx-time" size={14} style={{ color: "#495057" }}/>
                <span>{job.assignedDate}</span>
              </div>
            </div>
            
            {/* Column 3: Status */}
            <div className={styles.jobCardCenter}>
              <span className={styles.jobStatus}>{job.status}</span>
            </div>
            
            {/* Column 4: View Files Button */}
            <div className={styles.jobCardActions}>
              {job.showViewFiles && (
                <button className={styles.viewFilesButton}>View Files</button>
              )}
            </div>
            
            {/* Column 5: Toggle Switch */}
            <div className={styles.jobCardToggle}>
              <div className={styles.toggleSwitch}>
                <input 
                  type="checkbox" 
                  defaultChecked 
                  className={styles.toggleInput}
                  id={`toggle-${job.id}`}
                />
                <label 
                  htmlFor={`toggle-${job.id}`}
                  className={styles.toggleSlider}
                ></label>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AssignedJobs;