import React from "react";

function Contact() {
  return (
    <section className="contact" id="contact">
      <div className="contact-content">
        <h2 className="section-title">Get In Touch</h2>
        <p className="contact-description">
          Let's connect and discuss exciting opportunities in AI, data science,
          or web development. I'm always open to collaborating on innovative
          projects or exploring new challenges.
        </p>

        <div className="contact-container">
          <div className="contact-form-section">
            <h3 className="contact-subtitle">Send me a message</h3>

            {/* Web3Forms: keep action + hidden access_key if you intend to use their service */}
            <form
              className="contact-form"
              action="https://api.web3forms.com/submit"
              method="POST"
            >
              <input
                type="hidden"
                name="access_key"
                value="6490e6ea-0dfe-4724-a59d-f6481996db25"
              />
              <input
                type="hidden"
                name="redirect"
                value="https://web3forms.com/success"
              />
              <input
                type="hidden"
                name="subject"
                value="New Contact Form Submission from Portfolio"
              />
              <input
                type="hidden"
                name="from_name"
                value="Portfolio Contact Form"
              />

              <div className="form-group">
                <input
                  type="text"
                  id="name"
                  name="name"
                  placeholder="Your Name"
                  className="glass-card"
                  required
                  aria-label="Your name"
                />
              </div>

              <div className="form-group">
                <input
                  type="email"
                  id="email"
                  name="email"
                  placeholder="Your Email"
                  className="glass-card"
                  required
                  aria-label="Your email"
                />
              </div>

              <div className="form-group">
                <input
                  type="text"
                  id="user_subject"
                  name="user_subject"
                  placeholder="Subject"
                  className="glass-card"
                  required
                  aria-label="Subject"
                />
              </div>

              <div className="form-group">
                <textarea
                  id="message"
                  name="message"
                  placeholder="Your Message"
                  rows="5"
                  className="glass-card"
                  required
                  aria-label="Your message"
                ></textarea>
              </div>

              {/* hidden bot-check (keep as a checkbox with display none to catch bots) */}
              <input
                type="checkbox"
                name="botcheck"
                style={{ display: "none" }}
                aria-hidden="true"
              />

              <button type="submit" className="btn-primary contact-btn">
                Send Message <i className="fa-solid fa-paper-plane" />
              </button>
            </form>
          </div>

          <div className="contact-info-section">
            <h3 className="contact-subtitle">Let's connect</h3>

            <div className="contact-methods">
              <div className="contact-item glass-card">
                <div className="contact-icon">
                  <i className="fa-solid fa-envelope" />
                </div>
                <div className="contact-details">
                  <h4>Email</h4>
                  <p>ayushpatil0810@gmail.com</p>
                </div>
              </div>

              <div className="contact-item glass-card">
                <div className="contact-icon">
                  <i className="fa-solid fa-phone" />
                </div>
                <div className="contact-details">
                  <h4>Phone</h4>
                  <p>+91 98765 43210</p>
                </div>
              </div>

              <div className="contact-item glass-card">
                <div className="contact-icon">
                  <i className="fa-solid fa-location-dot" />
                </div>
                <div className="contact-details">
                  <h4>Location</h4>
                  <p>Pune, Maharashtra, India</p>
                </div>
              </div>
            </div>

            <div className="social-section">
              <h4 className="social-title">Follow me on</h4>
              <div className="social-links">
                <a
                  href="https://github.com/ayushpatil0810"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="social-link glass-card"
                >
                  <i className="fa-brands fa-github" />
                  <span>GitHub</span>
                </a>

                <a
                  href="https://linkedin.com/in/ayushpatil0810"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="social-link glass-card"
                >
                  <i className="fa-brands fa-linkedin" />
                  <span>LinkedIn</span>
                </a>

                <a
                  href="https://x.com/ayushpatil0810"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="social-link glass-card"
                >
                  <i className="fa-brands fa-x-twitter" />
                  <span>Twitter</span>
                </a>

                <a
                  href="https://instagram.com/ayushpatil0810"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="social-link glass-card"
                >
                  <i className="fa-brands fa-instagram" />
                  <span>Instagram</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Contact;
