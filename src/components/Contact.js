import React, { useState } from 'react';
import './Contact.css';

const FORMSPREE_ENDPOINT = 'https://formspree.io/f/xkjbqobp';

const Contact = () => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submissionStatus, setSubmissionStatus] = useState(null);

  const handleSubmit = async (event) => {
    event.preventDefault();
    const form = event.currentTarget;
    const formData = new FormData(form);
    const name = formData.get('name');

    formData.set('_subject', `Portfolio inquiry from ${name}`);
    setIsSubmitting(true);
    setSubmissionStatus(null);

    try {
      const response = await fetch(FORMSPREE_ENDPOINT, {
        method: 'POST',
        body: formData,
        headers: { Accept: 'application/json' },
      });

      if (!response.ok) {
        setSubmissionStatus({
          type: 'error',
          message: 'Your message could not be sent. Please try again or email me directly.',
        });
        return;
      }

      form.reset();
      setSubmissionStatus({ type: 'success', message: 'Thanks! Your message has been sent.' });
    } catch (error) {
      setSubmissionStatus({
        type: 'error',
        message: 'There was a connection problem. Please try again or email me directly.',
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section className="contact-section" id="contact">
      <div className="contact-container">
        <div className="section-label">
          <span className="section-number">05</span>
          <span className="section-title">CONTACT</span>
        </div>
        <div className="contact-layout">
          <div className="contact-info-block">
            <h2>How can I help you about your project?</h2>
            <br></br>
            <p>IIT Roorkee<br />Roorkee, Uttarakhand, India</p>
            <p><a href="mailto:vinayakjat.ps11@gmail.com">vinayakjat.ps11@gmail.com</a></p>
            <p>+91 7413882214</p>
          </div>
          <div className="contact-form-block">
            <p>Need assistance more about the services or discuss about the project? Or just drop a hii to connect!!</p>
            <form className="contact-form" action={FORMSPREE_ENDPOINT} method="POST" onSubmit={handleSubmit}>
              <input type="text" name="_gotcha" tabIndex="-1" autoComplete="off" hidden />
              <div className="form-group">
                <label htmlFor="name">What is your name *</label>
                <input type="text" id="name" name="name" required />
              </div>
              <div className="form-group">
                <label htmlFor="email">Your email address *</label>
                <input type="email" id="email" name="email" required />
              </div>
              {/* <div className="form-group">
                <label htmlFor="subject">Select one...</label>
                <select id="subject" name="subject">
                  <option value="">Select one...</option>
                  <option value="services">Services Inquiry</option>
                  <option value="project">Project Proposal</option>
                  <option value="other">Other</option>
                </select>
              </div> */}
              <div className="form-group">
                <label htmlFor="message">Tell us about your project *</label>
                <textarea id="message" name="message" rows="4" required></textarea>
              </div>
              <button type="submit" className="submit-button" disabled={isSubmitting}>
                {isSubmitting ? 'SENDING...' : 'SUBMIT'}
              </button>
              {submissionStatus && (
                <p className={`form-status form-status-${submissionStatus.type}`} role={submissionStatus.type === 'error' ? 'alert' : 'status'}>
                  {submissionStatus.message}
                </p>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;