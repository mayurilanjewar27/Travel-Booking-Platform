import "./Contact.css";

function Contact() {
  return (
    <div className="contact-page">

      <section className="page-header">
        <p>GET IN TOUCH</p>
        <h1>Contact Us</h1>
        <span>
          Have a question? Send us a message.
        </span>
      </section>

      <div className="contact-container">

        <div className="contact-info">

          <h2>Let's Talk</h2>

          <p>
            Contact us for travel-related questions,
            booking support, or other information.
          </p>

          <div className="contact-item">
            <strong>Email</strong>
            <span>support@travelbook.com</span>
          </div>

          <div className="contact-item">
            <strong>Phone</strong>
            <span>+91 98765 43210</span>
          </div>

          <div className="contact-item">
            <strong>Location</strong>
            <span>India</span>
          </div>

        </div>

        <form className="contact-form">

          <input
            type="text"
            placeholder="Your Name"
          />

          <input
            type="email"
            placeholder="Your Email"
          />

          <input
            type="text"
            placeholder="Subject"
          />

          <textarea
            rows="6"
            placeholder="Your Message"
          ></textarea>

          <button type="submit">
            Send Message
          </button>

        </form>

      </div>

    </div>
  );
}

export default Contact;