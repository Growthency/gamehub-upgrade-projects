import React from 'react';
import useTitle from '../hooks/useTitle';

const Contact = () => {
  useTitle('Contact Us');
  
  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Message sent! We will contact you soon.");
    e.target.reset();
  };

  return (
    <div className="page-container">
      <h2 className="section-title">Contact Us</h2>
      <div className="auth-form-container" style={{ margin: '0 auto' }}>
        <form className="auth-form" onSubmit={handleSubmit}>
           <div className="form-control">
             <label>Name</label>
             <input type="text" placeholder="Your Name" required />
           </div>
           <div className="form-control">
             <label>Email</label>
             <input type="email" placeholder="Your Email" required />
           </div>
           <div className="form-control">
             <label>Message</label>
             <textarea rows="4" placeholder="Your Message" required style={{ padding: '10px', borderRadius: '8px', background: '#1a1a2e', color: '#e0e0e0', border: '1px solid #404066' }}></textarea>
           </div>
           <div className="form-control">
             <button type="submit" className="btn btn-primary">Send Message</button>
           </div>
        </form>
      </div>
    </div>
  );
};

export default Contact;