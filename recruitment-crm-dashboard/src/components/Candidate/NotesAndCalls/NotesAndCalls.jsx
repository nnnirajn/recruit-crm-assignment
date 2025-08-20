// src/components/Candidate/NotesAndCalls/NotesAndCalls.jsx

import React, { useState } from 'react';
import styles from './NotesAndCalls.module.css';
import { Icon } from '../../common';
import { useCandidateContext } from '../../../context';

const NotesAndCalls = () => {
  const { notes } = useCandidateContext();
  const [activeTab, setActiveTab] = useState('all');

  const sidebarTabs = [
    { id: 'all', label: 'All' },
    { id: 'notes', label: 'Notes & Calls' },
    { id: 'tasks', label: 'Tasks' },
    { id: 'meeting', label: 'Meeting' },
    { id: 'files', label: 'Files' }
  ];

  return (
    <div className={styles.notesPanel}>
      {/* Top Icons Section - 4 Icons in Row */}
      <div className={styles.topIconsSection}>
        <div className={styles.iconButton}>
          <Icon name="bx-file" size={16}/>
        </div>
        <div className={styles.iconButton}>
          <Icon name="bx-phone" size={16} />
        </div>
        <div className={styles.iconButton}>
          <Icon name="bx-check-circle" size={16}/>
        </div>
        <div className={styles.iconButton}>
          <Icon name="bx-folder" size={16} />
        </div>
      </div>

      {/* Tabs Section - Figma Design */}
      <div className={styles.tabsSection}>
        <div className={styles.tabsContainer}>
          {sidebarTabs.map((tab) => (
            <button
              key={tab.id}
              className={`${styles.tab} ${activeTab === tab.id ? styles.activeTab : ''}`}
              onClick={() => setActiveTab(tab.id)}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Notes List */}
      <div className={styles.notesList}>
        {notes.map((note) => (
          <div key={note.id} className={styles.noteCard}>
            <div className={styles.noteHeader}>
              <div className={styles.noteHeaderLeft}>
                <div className={styles.noteIcon}>
                  <Icon name="bx-note" size={10} color="#2570CA" />
                </div>
                <span className={styles.noteType}>Note</span>
                <span className={styles.noteStatus}>To Do</span>
              </div>
            </div>
            
            <p className={styles.noteContent}>{note.content}</p>
            
            <div className={styles.noteFooter}>
              <div className={styles.noteAssociation}>
                {note.associations.length} Association(s)
              </div>
              
              <div className={styles.noteMeta}>
                <div className={styles.noteMetaItem}>
                  <Icon name="bx-user" size={12} style={{ color: "#495057" }}/>
                  <span>{note.createdBy}</span>
                </div>
                <div className={styles.noteMetaItem}>
                  <Icon name="bx-time" size={12} style={{ color: "#495057" }}/>
                  <span>{note.createdAt}</span>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Add Note Button */}
      {/* <div className={styles.panelFooter}>
        <button className={styles.addNoteButton}>
          <Icon name="bx-plus" size={16} />
          Add Note
        </button>
      </div> */}
    </div>
  );
};

export default NotesAndCalls;