import React from 'react';
import styles from './CandidateHeader.module.css';
import { Icon } from '../../common';
import { useCandidateContext } from '../../../context';
import profile from '../../../assets/images/profile.png'

const CandidateHeader = () => {
  const { candidate, setEditing } = useCandidateContext();

  const handleEditClick = () => {
    setEditing(true);
  };

  return (
    <div className={styles.candidateHeader}>
      <div className={styles.headerContent}>
        {/* Profile Image */}
        <div className={styles.profileSection}>
          <div className={styles.profileImage}>
            <img 
              src={profile} 
              alt={candidate.fullName}
              className={styles.avatar}
            />
          </div>
        </div>

        {/* Main Info */}
        <div className={styles.mainInfo}>
          <div className={styles.nameSection}>
            <div className={styles.nameRow}>
              <h1 className={styles.candidateName}>{candidate.fullName}</h1>
              
              {/* Social Media Icons */}
              <div className={styles.socialIcons}>
                {candidate.socialLinks.facebook && (
                  <div className={styles.socialIcon}>
                    <Icon name="facebook" size={16} />
                  </div>
                )}
                {candidate.socialLinks.twitter && (
                  <div className={styles.socialIcon}>
                    <Icon name="twitter" size={16} />
                  </div>
                )}
                {candidate.socialLinks.linkedin && (
                  <div className={styles.socialIcon}>
                    <Icon name="linkedin" size={16} />
                  </div>
                )}
                {candidate.socialLinks.github && (
                  <div className={styles.socialIcon}>
                    <Icon name="github" size={16} />
                  </div>
                )}
                {candidate.socialLinks.instagram && (
                  <div className={styles.socialIcon}>
                    <Icon name="instagram" size={16} />
                  </div>
                )}
              </div>
            </div>
            
            <div className={styles.positionInfo}>
              <span className={styles.position}>{candidate.position}</span>
              <span className={styles.location}>{candidate.location}</span>
              <span className={styles.city}>{candidate.city}</span>
            </div>
          </div>

          {/* Contact Info */}
          <div className={styles.contactInfo}>
            <div className={styles.contactItem}>
              <Icon name="envelope" size={16} className={styles.contactIcon} />
              <span className={styles.contactText}>{candidate.email}</span>
            </div>
            <div className={styles.contactItem}>
              <Icon name="phone" size={16} className={styles.contactIcon} />
              <span className={styles.contactText}>{candidate.phone}</span>
            </div>
          </div>
        </div>

        {/* Header Actions */}
        <div className={styles.headerActions}>
          <div className={styles.contactLinkedBadge}>
            Contact Linked
          </div>
          
          <div className={styles.actionIcons}>
            <button className={styles.actionIcon}>
              <Icon name="star" size={11} />
            </button>
            <button className={styles.actionIcon}>
              <Icon name="bell" size={11} />
            </button>
            <button className={styles.actionIcon} onClick={handleEditClick}>
              <Icon name="edit" size={11} />
            </button>
            <button className={styles.actionIcon}>
              <Icon name="dots-vertical-rounded" size={11} />
            </button>
          </div>
        </div>
      </div>

      {/* Status Bar */}
      <div className={styles.statusBar}>
        <div className={styles.statusLeft}>
          <div className={styles.statusItem}>
            <Icon name="user" size={14} className={styles.statusIcon} />
            <span className={styles.statusText}>{candidate.updatedBy}</span>
          </div>
          <div className={styles.statusItem}>
            <Icon name="time" size={14} className={styles.statusIcon} />
            <span className={styles.statusText}>{candidate.lastUpdated}</span>
          </div>
        </div>
        
        <div className={styles.statusRight}>
          <div className={styles.headerTabs}>
            <button className={styles.headerTab}>
              <Icon name="file" size={16} />
            </button>
            <button className={styles.headerTab}>
              <Icon name="phone" size={16} />
            </button>
            <button className={styles.headerTab}>
              <Icon name="check-circle" size={16} />
            </button>
            <button className={styles.headerTab}>
              <Icon name="folder" size={16} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CandidateHeader;