function Footer() {
  return (
    <footer className="footer" id="footer-section">
      <div className="footer-left">
        <h3>💖 About Us</h3>
        <p>Handcrafted accessories made with love.</p>
      </div>

      <div className="footer-links">
        <h3>🔗 Quick Links</h3>
        <a href="#">✦ Home</a>
        <a href="#">✦ Categories</a>
        <a href="#">✦ Contact</a>
      </div>

      <div className="footer-contact">
        <h3>📞 Contact Us</h3>
        <p>WhatsApp: +92 XXX XXXXXXX</p>
        <p>
          Instagram: {" "}
          <a
            href="https://www.instagram.com/bowsbymary_?igsh=MTEwYXpoeDNldXppNA=="
            target="_blank"
            rel="noopener noreferrer"
          >
            @bowsbymary_
          </a>
        </p>
      </div>
    </footer>
  );
}

export default Footer;
