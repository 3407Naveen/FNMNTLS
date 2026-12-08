'use client';

import React, { useState } from 'react';
import { CONTACT } from '@/data/content';

export default function ContactForm() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    budget: '',
    needs: ''
  });
  const [errors, setErrors] = useState<Record<string, boolean>>({});

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
    if (errors[e.target.name]) {
      setErrors(prev => ({ ...prev, [e.target.name]: false }));
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Basic validation
    const newErrors: Record<string, boolean> = {};
    if (!formData.name) newErrors.name = true;
    if (!formData.email) newErrors.email = true;
    if (!formData.needs) newErrors.needs = true;

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    setIsSubmitting(true);

    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
      setFormData({ name: '', email: '', company: '', budget: '', needs: '' });
    }, 1000);
  };

  if (isSuccess) {
    return (
      <div className="contact-success" style={{ padding: '40px', backgroundColor: '#111', border: '1px solid #333', textAlign: 'center' }}>
        <h3 className="headline-md" style={{ marginBottom: '16px', color: '#F5F5F5' }}>Inquiry Received</h3>
        <p style={{ color: '#C0C0C0', marginBottom: '24px' }}>
          Thank you for reaching out. A member of our team will be in contact shortly.
        </p>
        <button className="btn btn-primary" onClick={() => setIsSuccess(false)}>
          Submit Another
        </button>
      </div>
    );
  }

  return (
    <form className="contact-form" onSubmit={handleSubmit}>
      <div className="form-row" style={{ display: 'flex', gap: '24px', marginBottom: '24px' }}>
        <div className="form-group" style={{ flex: 1 }}>
          <label htmlFor="name" className="form-label">Name *</label>
          <input
            type="text"
            id="name"
            name="name"
            className={`form-input ${errors.name ? 'error' : ''}`}
            value={formData.name}
            onChange={handleChange}
            aria-invalid={!!errors.name}
            style={{ borderColor: errors.name ? '#ff3333' : '#333' }}
          />
          {errors.name && (
            <span style={{ color: '#ff3333', fontSize: '0.75rem', marginTop: '4px' }}>
              Please enter your name
            </span>
          )}
        </div>
        <div className="form-group" style={{ flex: 1 }}>
          <label htmlFor="email" className="form-label">Email *</label>
          <input
            type="email"
            id="email"
            name="email"
            className={`form-input ${errors.email ? 'error' : ''}`}
            value={formData.email}
            onChange={handleChange}
            aria-invalid={!!errors.email}
            style={{ borderColor: errors.email ? '#ff3333' : '#333' }}
          />
          {errors.email && (
            <span style={{ color: '#ff3333', fontSize: '0.75rem', marginTop: '4px' }}>
              Please enter a valid email address
            </span>
          )}
        </div>
      </div>

      <div className="form-row" style={{ display: 'flex', gap: '24px', marginBottom: '24px' }}>
        <div className="form-group" style={{ flex: 1 }}>
          <label htmlFor="company" className="form-label">Company</label>
          <input
            type="text"
            id="company"
            name="company"
            className="form-input"
            value={formData.company}
            onChange={handleChange}
          />
        </div>
        <div className="form-group" style={{ flex: 1 }}>
          <label htmlFor="budget" className="form-label">Budget Range</label>
          <select
            id="budget"
            name="budget"
            className="form-select"
            value={formData.budget}
            onChange={handleChange}
          >
            <option value="" disabled>Select a range</option>
            {CONTACT.budgetOptions.map((opt, i) => (
              <option key={i} value={opt}>{opt}</option>
            ))}
          </select>
        </div>
      </div>

      <div className="form-group" style={{ marginBottom: '32px' }}>
        <label htmlFor="needs" className="form-label">What do you need? *</label>
        <textarea
          id="needs"
          name="needs"
          rows={5}
          className={`form-textarea ${errors.needs ? 'error' : ''}`}
          value={formData.needs}
          onChange={handleChange}
          aria-invalid={!!errors.needs}
          style={{ borderColor: errors.needs ? '#ff3333' : '#333', resize: 'vertical' }}
        ></textarea>
        {errors.needs && (
          <span style={{ color: '#ff3333', fontSize: '0.75rem', marginTop: '4px' }}>
            Please specify your project details
          </span>
        )}
      </div>

      <button type="submit" className="btn btn-primary" disabled={isSubmitting} style={{ width: '100%' }}>
        {isSubmitting ? 'INITIATING...' : 'INITIATE PROJECT'}
      </button>
    </form>
  );
}
