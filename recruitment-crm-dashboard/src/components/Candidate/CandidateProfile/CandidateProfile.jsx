import React from 'react';
import styles from './CandidateProfile.module.css';
import Icon from '../../common/Icon/Icon';
import {useCandidateContext} from '../../../context';
import CandidateDetails from '../CandidateDetails/CandidateDetails';
import CandidateTabs from '../CandidateTabs/CandidateTabs';
import EditCandidateModal from '../EditCandidateModal/EditCandidateModal';
import profile from '../../../assets/images/profile.png'

const CandidateProfile = () => {
  const {candidate, setEditing} = useCandidateContext();

  const handleEditClick = () => {
    setEditing(true);
  };

  return (
    <div className={styles.candidateProfile}>
      <div className={styles.headerNav}>
        <div className={styles.breadcrumb}>
          <span className={styles.breadcrumbLink}>Candidates</span>
          <span className={styles.breadcrumbSeparator}>
            <Icon name="bx-chevron-right" size={16} />
          </span>
          <span className={styles.breadcrumbCurrent}>Robert Hardy</span>
          <div className={styles.breadcrumbIdBorder}>
          <span className={styles.breadcrumbId}>ID - 231</span>
          </div>
        </div>
        <div className={styles.headerActions}>
          <button className={styles.headerButton}>
            Request Profile Update
          </button>
          <button className={styles.headerButton}>Previous</button>
          <button className={styles.headerButton}>Next</button>
        </div>
      </div>

      <div className={styles.headerDividerLine}></div>

      <div className={styles.profileHeader}>
        <div className={styles.profileContent}>
          <div className={styles.profileLeft}>
            <div className={styles.profileAvatar}>
              <img
                src={profile}
                alt={candidate.fullName}
                className={styles.avatarImage}
              />
            </div>

            <div className={styles.profileInfo}>
              <div className={styles.nameSection}>
                <h1 className={styles.candidateName}>{candidate.fullName}</h1>
                <div className={styles.socialIcons}>
                  <div
                    className={styles.socialIcon}
                    style={{backgroundColor: '#1877F2'}}>
                    <Icon name="bxl-facebook" size={10} />
                  </div>
                  <div
                    className={styles.socialIcon}
                    style={{backgroundColor: '#1DA1F2'}}>
                    <Icon name="bxl-twitter" size={10} />
                  </div>
                  <div
                    className={styles.socialIcon}
                    style={{backgroundColor: '#0A66C2'}}>
                    <Icon name="bxl-linkedin" size={10} />
                  </div>
                  <div
                    className={styles.socialIcon}
                    style={{backgroundColor: '#333'}}>
                    <Icon name="bxl-github" size={10} />
                  </div>
                  <div
                    className={styles.socialIcon}
                    style={{backgroundColor: '#0F4C57'}}>
                    <Icon name="bxs-x" size={10} />
                  </div>
                </div>
              </div>

              {/* Position Info */}
              <div className={styles.positionInfo}>
                <span className={styles.position}>{candidate.position}</span>
                <span className={styles.separator}>•</span>
                <span className={styles.location}>{candidate.location}</span>
                <span className={styles.separator}>•</span>
                <span className={styles.city}>{candidate.city}</span>
              </div>
            </div>
          </div>

          <div className={styles.profileRight}>
            <div className={styles.contactLinkedBadge}>Contact Linked</div>

            <button className={styles.actionButton}>
              <Icon name="bx-star" size={16} />
            </button>
            <button className={styles.actionButton}>
              <Icon name="bx-bell" size={16} />
            </button>
            <button className={styles.actionButton} onClick={handleEditClick}>
              <Icon name="bx-edit" size={16} />
            </button>
            <button className={styles.actionButton}>
              <Icon name="bx-dots-vertical-rounded" size={16} />
            </button>
          </div>
        </div>

        <div className={styles.dividerLine}></div>
        <div className={styles.contactSection}>
          <div className={styles.contactInfo}>
            <div className={styles.contactItem}>
              <Icon name="bx-envelope" size={18} />
              <span className={styles.contactLink}>
                {candidate.email}
              </span>
            </div>
            <div className={styles.contactItem}>
              <Icon name="bx-phone" size={15} />
              <span className={styles.contactText}>{candidate.phone}</span>
            </div>
          </div>

          <div className={styles.statusInfo}>
            <div className={styles.statusItem}>
              <Icon name="bx-user" size={14} />
              <span className={styles.statusText}>{candidate.updatedBy}</span>
            </div>
            <div className={styles.statusItem}>
              <Icon name="bx-time" size={14} />
              <span className={styles.statusText}>{candidate.lastUpdated}</span>
            </div>
          </div>
        </div>
      </div>

      <CandidateDetails />

      <CandidateTabs />

      {/* Edit Modal */}
      <EditCandidateModal />
    </div>
  );
};

export default CandidateProfile;