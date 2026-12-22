import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, CheckCircle2, Github, Linkedin, Mail, Send } from 'lucide-react';
import './Contact.css';

// Uses VITE_API_URL when deployed, or defaults to the local Express backend
const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';

// Replace with your confirmed email address when ready
const PLACEHOLDER_EMAIL = 'tilekaraditya80@gmail.com';

function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [status, setStatus] = useState('idle'); // 'idle' | 'submitting' | 'success' | 'error'
  const [feedback, setFeedback] = useState('');

  function handleChange(event) {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setStatus('submitting');
    setFeedback('');

    try {
      const response = await fetch(`${API_BASE_URL}/api/contact`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (!response.ok) {
        setStatus('error');
        setFeedback(data.error || 'Could not send your message. Please check your details.');
        return;
      }

      setStatus('success');
      setFeedback(data.message || 'Thank you! Your message has been saved.');
      setFormData({ name: '', email: '', subject: '', message: '' });
    } catch {
      setStatus('error');
      setFeedback(
        'Could not reach the server. Please make sure the backend is running on port 5000.'
      );
    }
  }

  return (
    <section id="contact" className="chapter contact-section">
      <div className="chapter-inner">
        <div className="section-label">
          <span className="section-label-title">07 &mdash; CONTACT</span>
          <span className="section-label-meta">GET IN TOUCH</span>
        </div>

        <div className="contact-grid">
          {/* Left editorial CTA & direct links */}
          <motion.div
            className="contact-info"
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.72, ease: [0.22, 1, 0.36, 1] }}
          >
            <h2 className="glitch-hover">
              Let&apos;s build <em>something</em> meaningful together.
            </h2>

            <p className="contact-copy">
              Have a question about a project, want to collaborate on a web app, or just
              want to connect? Send a message using the form or reach out on GitHub and
              LinkedIn.
            </p>

            <div className="contact-links">
              <div className="contact-link-row">
                <Mail size={18} className="contact-link-icon" />
                <div>
                  <span className="contact-link-label">Email (Placeholder)</span>
                  <span className="contact-link-value">{PLACEHOLDER_EMAIL}</span>
                </div>
              </div>

              <a
                href="https://github.com/Adityatilekar29"
                target="_blank"
                rel="noreferrer"
                className="contact-link-row contact-link-interactive"
              >
                <Github size={18} className="contact-link-icon" />
                <div>
                  <span className="contact-link-label">GitHub</span>
                  <span className="contact-link-value">github.com/Adityatilekar29</span>
                </div>
                <ArrowUpRight size={17} className="contact-link-arrow" />
              </a>

              <a
                href="https://www.linkedin.com/in/aditya-tilekar-4328a5393/"
                target="_blank"
                rel="noreferrer"
                className="contact-link-row contact-link-interactive"
              >
                <Linkedin size={18} className="contact-link-icon" />
                <div>
                  <span className="contact-link-label">LinkedIn</span>
                  <span className="contact-link-value">linkedin.com/in/aditya-tilekar</span>
                </div>
                <ArrowUpRight size={17} className="contact-link-arrow" />
              </a>
            </div>
          </motion.div>

          {/* Right contact form connected to Express + MongoDB backend */}
          <motion.form
            className="contact-form"
            onSubmit={handleSubmit}
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.72, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="form-row">
              <div className="form-group">
                <label htmlFor="name">Name</label>
                <input
                  id="name"
                  name="name"
                  type="text"
                  placeholder="Your name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="email">Email</label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  placeholder="you@example.com"
                  value={formData.email}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>

            <div className="form-group">
              <label htmlFor="subject">Subject</label>
              <input
                id="subject"
                name="subject"
                type="text"
                placeholder="What is this about?"
                value={formData.subject}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="message">Message</label>
              <textarea
                id="message"
                name="message"
                rows="5"
                placeholder="Write your message here..."
                value={formData.message}
                onChange={handleChange}
                required
              />
            </div>

            {feedback && (
              <p
                className={`form-feedback ${status === 'success' ? 'form-feedback-success' : 'form-feedback-error'
                  }`}
                role="status"
              >
                {status === 'success' && <CheckCircle2 size={16} />}
                <span>{feedback}</span>
              </p>
            )}

            <button
              type="submit"
              className="pill-btn pill-btn-primary contact-submit-btn"
              disabled={status === 'submitting'}
            >
              <span>{status === 'submitting' ? 'Sending...' : 'Send Message'}</span>
              <Send size={16} />
            </button>
          </motion.form>
        </div>
      </div>
    </section>
  );
}

export default Contact;
