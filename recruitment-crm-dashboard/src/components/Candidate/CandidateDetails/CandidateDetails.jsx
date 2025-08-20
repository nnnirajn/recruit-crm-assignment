import React from 'react';
import styles from './CandidateDetails.module.css';
import { useCandidateContext } from '../../../context';

const CandidateDetails = () => {
  const { candidate } = useCandidateContext();

  const detailsData = [
    { label: 'Current Organization', value: candidate.currentOrganization },
    { label: 'Summary', value: 'Current Organization' }, 
    { label: 'Skills', value: candidate.skills.join(', ') },
    { label: 'Current Employment Status', value: candidate.currentEmploymentStatus },
    { label: 'Available From', value: candidate.availableFrom },
    { label: 'Date of Birth', value: candidate.dateOfBirth },
    { label: 'Current Salary', value: candidate.currentSalary },
    { label: 'Relevant Experience', value: candidate.relevantExperience },
    { label: 'Notice Period', value: candidate.noticePeriod },
    { label: 'Salary Expectation', value: candidate.salaryExpectation },
    { label: 'Full Address', value: candidate.fullAddress },
    { label: 'Status', value: candidate.status },
    { label: 'Resume', value: candidate.resume },
    { label: 'Salary Type', value: candidate.salaryType },
    { label: 'Total Experience', value: candidate.totalExperience },
    { label: 'Language Skills', value: candidate.languageSkills }
  ];



   return (
    <div className={styles.candidateDetails}>
      <div className={styles.detailsGrid}>
       {detailsData.map((item, index) => (
        <React.Fragment key={index}>
          <div className={styles.detailLabel}>{item.label}</div>
          <div className={item.isLink ? styles.detailValueLink : styles.detailValue}>{item.value}</div>
        </React.Fragment>
        ))}

      </div>
    </div>
  );
};

export default CandidateDetails;