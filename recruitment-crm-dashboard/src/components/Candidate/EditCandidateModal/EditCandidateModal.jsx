// src/components/Candidate/EditCandidateModal/EditCandidateModal.jsx
import React, { useState, useEffect } from 'react';
import Modal from '../../common/Modal/Modal';
import Input from '../../common/Input/Input';
import Button from '../../common/Button/Button';
import { useCandidateContext } from '../../../context';
import styles from './EditCandidateModal.module.css';

const EditCandidateModal = () => {
  const { candidate, isEditing, setEditing, updateCandidate } = useCandidateContext();
  
  // Form state with all candidate fields
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    position: '',
    location: '',
    city: '',
    currentOrganization: '',
    skills: '',
    availableFrom: '',
    currentSalary: '',
    noticePeriod: '',
    fullAddress: '',
    totalExperience: '',
    currentEmploymentStatus: '',
    dateOfBirth: '',
    relevantExperience: '',
    salaryExpectation: '',
    status: '',
    salaryType: '',
    languageSkills: ''
  });

  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Initialize form data when modal opens
  useEffect(() => {
    if (isEditing && candidate) {
      setFormData({
        firstName: candidate.firstName || '',
        lastName: candidate.lastName || '',
        email: candidate.email || '',
        phone: candidate.phone || '',
        position: candidate.position || '',
        location: candidate.location || '',
        city: candidate.city || '',
        currentOrganization: candidate.currentOrganization || '',
        skills: candidate.skills ? candidate.skills.join(', ') : '',
        availableFrom: candidate.availableFrom || '',
        currentSalary: candidate.currentSalary || '',
        noticePeriod: candidate.noticePeriod || '',
        fullAddress: candidate.fullAddress || '',
        totalExperience: candidate.totalExperience || '',
        currentEmploymentStatus: candidate.currentEmploymentStatus || '',
        dateOfBirth: candidate.dateOfBirth || '',
        relevantExperience: candidate.relevantExperience || '',
        salaryExpectation: candidate.salaryExpectation || '',
        status: candidate.status || '',
        salaryType: candidate.salaryType || '',
        languageSkills: candidate.languageSkills || ''
      });
      setErrors({});
      setTouched({});
    }
  }, [isEditing, candidate]);

  // Advanced validation functions
  const validateField = (field, value) => {
    let error = '';

    switch (field) {
      case 'firstName':
        if (!value.trim()) {
          error = 'First name is required';
        } else if (value.trim().length < 2) {
          error = 'First name must be at least 2 characters';
        } else if (!/^[a-zA-Z\s]+$/.test(value.trim())) {
          error = 'First name can only contain letters';
        }
        break;

      case 'lastName':
        if (!value.trim()) {
          error = 'Last name is required';
        } else if (value.trim().length < 2) {
          error = 'Last name must be at least 2 characters';
        } else if (!/^[a-zA-Z\s]+$/.test(value.trim())) {
          error = 'Last name can only contain letters';
        }
        break;

      case 'email':
        if (!value.trim()) {
          error = 'Email is required';
        } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim())) {
          error = 'Please enter a valid email address';
        }
        break;

      case 'phone':
        if (!value.trim()) {
          error = 'Phone number is required';
        } else if (!/^[+]?[0-9\s\-()]{10,}$/.test(value.trim())) {
          error = 'Please enter a valid phone number';
        }
        break;

      case 'position':
        if (!value.trim()) {
          error = 'Position is required';
        } else if (value.trim().length < 2) {
          error = 'Position must be at least 2 characters';
        }
        break;

      case 'currentSalary':
        if (value.trim() && !/^[$]?[\d,]+$/.test(value.trim())) {
          error = 'Please enter a valid salary amount';
        }
        break;

      case 'salaryExpectation':
        if (value.trim() && !/^[$]?[\d,]+$/.test(value.trim())) {
          error = 'Please enter a valid salary amount';
        }
        break;

      case 'totalExperience':
        if (value.trim() && !/^\d+\s*(year|years|yr|yrs|month|months|mo|mos)?\s*$/i.test(value.trim())) {
          error = 'Please enter valid experience (e.g., "5 years", "2 months")';
        }
        break;

      case 'relevantExperience':
        if (value.trim() && !/^\d+\s*(year|years|yr|yrs|month|months|mo|mos)?\s*$/i.test(value.trim())) {
          error = 'Please enter valid experience (e.g., "7 years", "6 months")';
        }
        break;

      case 'noticePeriod':
        if (value.trim() && !/^\d+\s*(day|days|week|weeks|month|months)?\s*$/i.test(value.trim())) {
          error = 'Please enter valid notice period (e.g., "30 days", "2 months")';
        }
        break;

      default:
        break;
    }

    return error;
  };

  const handleInputChange = (field) => (e) => {
    const value = e.target.value;
    
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));

    // Validate field if it has been touched
    if (touched[field]) {
      const fieldError = validateField(field, value);
      setErrors(prev => ({
        ...prev,
        [field]: fieldError
      }));
    }
  };

  const handleInputBlur = (field) => () => {
    setTouched(prev => ({
      ...prev,
      [field]: true
    }));

    // Validate field on blur
    const fieldError = validateField(field, formData[field]);
    setErrors(prev => ({
      ...prev,
      [field]: fieldError
    }));
  };

  const validateAllFields = () => {
    const newErrors = {};
    
    // Validate all fields
    Object.keys(formData).forEach(field => {
      const error = validateField(field, formData[field]);
      if (error) {
        newErrors[field] = error;
      }
    });

    // Mark all fields as touched
    const allTouched = {};
    Object.keys(formData).forEach(field => {
      allTouched[field] = true;
    });
    setTouched(allTouched);

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validateAllFields()) {
      // Scroll to first error
      const firstErrorField = Object.keys(errors)[0];
      if (firstErrorField) {
        const errorElement = document.querySelector(`[name="${firstErrorField}"]`);
        if (errorElement) {
          errorElement.focus();
          errorElement.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
      }
      return;
    }

    setIsSubmitting(true);

    try {
      // Simulate API call delay
      await new Promise(resolve => setTimeout(resolve, 1000));

      // Prepare updated candidate data
      const updatedCandidate = {
        ...candidate,
        firstName: formData.firstName.trim(),
        lastName: formData.lastName.trim(),
        fullName: `${formData.firstName.trim()} ${formData.lastName.trim()}`,
        email: formData.email.trim(),
        phone: formData.phone.trim(),
        position: formData.position.trim(),
        location: formData.location.trim(),
        city: formData.city.trim(),
        currentOrganization: formData.currentOrganization.trim(),
        skills: formData.skills.split(',').map(skill => skill.trim()).filter(skill => skill),
        availableFrom: formData.availableFrom.trim(),
        currentSalary: formData.currentSalary.trim(),
        noticePeriod: formData.noticePeriod.trim(),
        fullAddress: formData.fullAddress.trim(),
        totalExperience: formData.totalExperience.trim(),
        currentEmploymentStatus: formData.currentEmploymentStatus.trim(),
        dateOfBirth: formData.dateOfBirth.trim(),
        relevantExperience: formData.relevantExperience.trim(),
        salaryExpectation: formData.salaryExpectation.trim(),
        status: formData.status.trim(),
        salaryType: formData.salaryType.trim(),
        languageSkills: formData.languageSkills.trim(),
        lastUpdated: new Date().toLocaleString('en-US', {
          year: 'numeric',
          month: 'short', 
          day: 'numeric',
          hour: 'numeric',
          minute: '2-digit',
          hour12: true
        })
      };

      // Update candidate using context
      updateCandidate(updatedCandidate);
      
      // Close modal
      handleClose();
    } catch (error) {
      console.error('Error updating candidate:', error);
      // Handle error (could show toast notification)
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleClose = () => {
    setEditing(false);
    setErrors({});
    setTouched({});
    setIsSubmitting(false);
  };

  const hasErrors = Object.values(errors).some(error => error);
  const hasRequiredFields = formData.firstName && formData.lastName && formData.email && formData.phone && formData.position;

  return (
    <Modal
      isOpen={isEditing}
      onClose={handleClose}
      title="Edit Candidate Details"
      size="lg"
    >
      <form onSubmit={handleSubmit} className={styles.editForm} noValidate>
        {/* Personal Information Section */}
        <div className={styles.section}>
          <h3 className={styles.sectionTitle}>Personal Information</h3>
          <div className={styles.fieldGrid}>
            <Input
              name="firstName"
              label="First Name"
              value={formData.firstName}
              onChange={handleInputChange('firstName')}
              onBlur={handleInputBlur('firstName')}
              placeholder="Enter first name"
              required
              error={touched.firstName ? errors.firstName : ''}
              disabled={isSubmitting}
            />
            <Input
              name="lastName"
              label="Last Name"
              value={formData.lastName}
              onChange={handleInputChange('lastName')}
              onBlur={handleInputBlur('lastName')}
              placeholder="Enter last name"
              required
              error={touched.lastName ? errors.lastName : ''}
              disabled={isSubmitting}
            />
            <Input
              name="email"
              label="Email"
              type="email"
              value={formData.email}
              onChange={handleInputChange('email')}
              onBlur={handleInputBlur('email')}
              placeholder="Enter email address"
              required
              error={touched.email ? errors.email : ''}
              disabled={isSubmitting}
            />
            <Input
              name="phone"
              label="Phone"
              value={formData.phone}
              onChange={handleInputChange('phone')}
              onBlur={handleInputBlur('phone')}
              placeholder="Enter phone number"
              required
              error={touched.phone ? errors.phone : ''}
              disabled={isSubmitting}
            />
            <Input
              name="dateOfBirth"
              label="Date of Birth"
              value={formData.dateOfBirth}
              onChange={handleInputChange('dateOfBirth')}
              onBlur={handleInputBlur('dateOfBirth')}
              placeholder="e.g., 15 June 1993"
              error={touched.dateOfBirth ? errors.dateOfBirth : ''}
              disabled={isSubmitting}
            />
            <Input
              name="fullAddress"
              label="Full Address"
              value={formData.fullAddress}
              onChange={handleInputChange('fullAddress')}
              onBlur={handleInputBlur('fullAddress')}
              placeholder="Enter full address"
              error={touched.fullAddress ? errors.fullAddress : ''}
              disabled={isSubmitting}
            />
          </div>
        </div>

        {/* Professional Information Section */}
        <div className={styles.section}>
          <h3 className={styles.sectionTitle}>Professional Information</h3>
          <div className={styles.fieldGrid}>
            <Input
              name="position"
              label="Position"
              value={formData.position}
              onChange={handleInputChange('position')}
              onBlur={handleInputBlur('position')}
              placeholder="Enter position"
              required
              error={touched.position ? errors.position : ''}
              disabled={isSubmitting}
            />
            <Input
              name="currentOrganization"
              label="Current Organization"
              value={formData.currentOrganization}
              onChange={handleInputChange('currentOrganization')}
              onBlur={handleInputBlur('currentOrganization')}
              placeholder="Enter current organization"
              error={touched.currentOrganization ? errors.currentOrganization : ''}
              disabled={isSubmitting}
            />
            <Input
              name="location"
              label="Location"
              value={formData.location}
              onChange={handleInputChange('location')}
              onBlur={handleInputBlur('location')}
              placeholder="Enter location"
              error={touched.location ? errors.location : ''}
              disabled={isSubmitting}
            />
            <Input
              name="city"
              label="City"
              value={formData.city}
              onChange={handleInputChange('city')}
              onBlur={handleInputBlur('city')}
              placeholder="Enter city"
              error={touched.city ? errors.city : ''}
              disabled={isSubmitting}
            />
            <Input
              name="skills"
              label="Skills (comma-separated)"
              value={formData.skills}
              onChange={handleInputChange('skills')}
              onBlur={handleInputBlur('skills')}
              placeholder="e.g., HTML, CSS, Javascript"
              error={touched.skills ? errors.skills : ''}
              disabled={isSubmitting}
            />
            <Input
              name="totalExperience"
              label="Total Experience"
              value={formData.totalExperience}
              onChange={handleInputChange('totalExperience')}
              onBlur={handleInputBlur('totalExperience')}
              placeholder="e.g., 5 Years"
              error={touched.totalExperience ? errors.totalExperience : ''}
              disabled={isSubmitting}
            />
          </div>
        </div>

        {/* Employment Details Section */}
        <div className={styles.section}>
          <h3 className={styles.sectionTitle}>Employment Details</h3>
          <div className={styles.fieldGrid}>
            <Input
              name="currentEmploymentStatus"
              label="Current Employment Status"
              value={formData.currentEmploymentStatus}
              onChange={handleInputChange('currentEmploymentStatus')}
              onBlur={handleInputBlur('currentEmploymentStatus')}
              placeholder="e.g., Employed"
              error={touched.currentEmploymentStatus ? errors.currentEmploymentStatus : ''}
              disabled={isSubmitting}
            />
            <Input
              name="availableFrom"
              label="Available From"
              value={formData.availableFrom}
              onChange={handleInputChange('availableFrom')}
              onBlur={handleInputBlur('availableFrom')}
              placeholder="e.g., Jul, 14, 2023"
              error={touched.availableFrom ? errors.availableFrom : ''}
              disabled={isSubmitting}
            />
            <Input
              name="currentSalary"
              label="Current Salary"
              value={formData.currentSalary}
              onChange={handleInputChange('currentSalary')}
              onBlur={handleInputBlur('currentSalary')}
              placeholder="e.g., $6000"
              error={touched.currentSalary ? errors.currentSalary : ''}
              disabled={isSubmitting}
            />
            <Input
              name="salaryExpectation"
              label="Salary Expectation"
              value={formData.salaryExpectation}
              onChange={handleInputChange('salaryExpectation')}
              onBlur={handleInputBlur('salaryExpectation')}
              placeholder="e.g., $9000"
              error={touched.salaryExpectation ? errors.salaryExpectation : ''}
              disabled={isSubmitting}
            />
            <Input
              name="salaryType"
              label="Salary Type"
              value={formData.salaryType}
              onChange={handleInputChange('salaryType')}
              onBlur={handleInputBlur('salaryType')}
              placeholder="e.g., Annual"
              error={touched.salaryType ? errors.salaryType : ''}
              disabled={isSubmitting}
            />
            <Input
              name="noticePeriod"
              label="Notice Period"
              value={formData.noticePeriod}
              onChange={handleInputChange('noticePeriod')}
              onBlur={handleInputBlur('noticePeriod')}
              placeholder="e.g., 90 Days"
              error={touched.noticePeriod ? errors.noticePeriod : ''}
              disabled={isSubmitting}
            />
          </div>
        </div>

        {/* Additional Information Section */}
        <div className={styles.section}>
          <h3 className={styles.sectionTitle}>Additional Information</h3>
          <div className={styles.fieldGrid}>
            <Input
              name="relevantExperience"
              label="Relevant Experience"
              value={formData.relevantExperience}
              onChange={handleInputChange('relevantExperience')}
              onBlur={handleInputBlur('relevantExperience')}
              placeholder="e.g., 7 Years"
              error={touched.relevantExperience ? errors.relevantExperience : ''}
              disabled={isSubmitting}
            />
            <Input
              name="languageSkills"
              label="Language Skills"
              value={formData.languageSkills}
              onChange={handleInputChange('languageSkills')}
              onBlur={handleInputBlur('languageSkills')}
              placeholder="e.g., English(Elementary proficiency)"
              error={touched.languageSkills ? errors.languageSkills : ''}
              disabled={isSubmitting}
            />
            <Input
              name="status"
              label="Status"
              value={formData.status}
              onChange={handleInputChange('status')}
              onBlur={handleInputBlur('status')}
              placeholder="e.g., Submitted to Client"
              error={touched.status ? errors.status : ''}
              disabled={isSubmitting}
            />
          </div>
        </div>

        {/* Form Actions */}
        <div className={styles.actions}>
          <Button 
            type="button" 
            variant="secondary" 
            onClick={handleClose}
            disabled={isSubmitting}
          >
            Cancel
          </Button>
          <Button 
            type="submit" 
            variant="primary"
            disabled={isSubmitting || hasErrors || !hasRequiredFields}
            className={isSubmitting ? styles.submitting : ''}
          >
            {isSubmitting ? 'Saving...' : 'Save Changes'}
          </Button>
        </div>
      </form>
    </Modal>
  );
};

export default EditCandidateModal;