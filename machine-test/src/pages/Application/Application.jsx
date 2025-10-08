import React, { useState } from 'react';
import './Application.css';

const ApplicationForm = () => {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    gender: '', 
    dob: '',
    shortBio: '',
    resumeFile: null, 
  });

  const handleChange = (e) => {
    const { name, value, type } = e.target;

    // Special case for file input
    if (type === 'file') {
      setFormData({
        ...formData,
        [name]: e.target.files[0], // Store the File object
      });
    } else {
      setFormData({
        ...formData,
        [name]: value,
      });
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Form Data Submitted:', formData);
  };

  // ... rest of the component
  return (
    <div className="form-container">
      <h1>Application Form</h1>
      <form onSubmit={handleSubmit}>
        
        <div className="form-grid">
          {/* Full Name */}
          <div className="form-group">
            <label htmlFor="fullName">Full Name</label>
            <input
              type="text"
              id="fullName"
              name="fullName"
              value={formData.fullName}
              onChange={handleChange}
              required
            />
          </div>

          {/* Email Address */}
          <div className="form-group">
            <label htmlFor="email">Email Address</label>
            <input
              type="email"
              id="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              required
            />
          </div>

          {/* Phone */}
          <div className="form-group">
            <label htmlFor="phone">Phone</label>
            <input
              type="tel"
              id="phone"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              pattern="[0-9]{10}" // Example pattern for 10 digits
            />
          </div>

          {/* Gender (radiobutton) */}
        <div className="form-group">
        <label>Gender *</label>
        <div className="radio-group">
            {/* Option 1: Male */}
            <label className="radio-label">
            <input
                type="radio"
                name="gender"
                value="male"
                checked={formData.gender === 'male'}
                onChange={handleChange}
            />
            Male
            </label>

            {/* Option 2: Female */}
            <label className="radio-label">
            <input
                type="radio"
                name="gender"
                value="female"
                checked={formData.gender === 'female'}
                onChange={handleChange}
            />
            Female
            </label>
            
            {/* Option 3: Other */}
            <label className="radio-label">
            <input
                type="radio"
                name="gender"
                value="other"
                checked={formData.gender === 'other'}
                onChange={handleChange}
            />
            Other
            </label>
        </div>
        </div>

          {/* DOB */}
          <div className="form-group">
            <label htmlFor="dob">Date of Birth</label>
            <input
              type="date"
              id="dob"
              name="dob"
              value={formData.dob}
              onChange={handleChange}
              required
            />
          </div>

        </div> {/* End of form-grid */}
        
        {/* Short Bio (Full Width) */}
        <div className="form-group full-width">
          <label htmlFor="shortBio">Short Bio</label>
          <textarea
            id="shortBio"
            name="shortBio"
            value={formData.shortBio}
            onChange={handleChange}
            rows="5"
            maxLength="500" // Example limit
          />
        </div>
        
        {/* Resume Upload (Full Width) */}
        <div className="form-group full-width">
          <label htmlFor="resumeFile">Resume Upload</label>
          <input
            type="file"
            id="resumeFile"
            name="resumeFile"
            onChange={handleChange}
            accept=".pdf,.doc,.docx" // Specify accepted file types
            required
          />
          {formData.resumeFile && (
            <p>Selected File: **{formData.resumeFile.name}**</p>
          )}
        </div>

        <button type="submit">Submit Application</button>
      </form>
    </div>
  );
};

export default ApplicationForm;