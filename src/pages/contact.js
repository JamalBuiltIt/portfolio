import "./css/contact.css";

export default function Contact() {
  return (
    <div className="contact-page">
      <div className="contact-header">
        <h1>Get in Touch</h1>
        <p>
          I’d love to hear from you! Whether you have a question, want to
          collaborate, or just want to say hi — feel free to reach out.
        </p>
      </div>

      <div className="contact-info">
        <div className="contact-card">
          <h2>Contact Information</h2>
          <p><strong>Phone:</strong> (850) 242-3705</p>
          <p><strong>Email:</strong> <a href="mailto:Jamalparker70@gmail.com">Jamalparker70@gmail.com</a></p>
        </div>

        <form className="contact-form">
          <h2>Send a Message</h2>
          <div className="form-group">
            <label>Name</label>
            <input type="text" placeholder="Your Name" required />
          </div>

          <div className="form-group">
            <label>Email</label>
            <input type="email" placeholder="Your Email" required />
          </div>

          <div className="form-group">
            <label>Message</label>
            <textarea rows="5" placeholder="Your Message..." required></textarea>
          </div>

          <button type="submit" className="send-btn">Send Message</button>
        </form>
      </div>
    </div>
  );
}


