import React from "react";
import styles from "./footer.module.css";

function Footer() {
  return (
    <div className={styles.footerContainer}>
      <footer className={styles.footer}>
      {/* Contact Info */}
        <div className={styles.footerSection}>
          <h2>Contact</h2>
          <p>📞 +45 60 68 62 27</p>
          <p>✉️ info@goodFood.dk</p>
          <p>📍 Ro'stov, 4000 Roskilde</p>
        </div>
        {/* Social Media */}
        <div className={styles.footerSection}>
          <h2>Follow us on social media</h2>
          <ul className={styles.footerLinks}>
            <li><a href="#">Facebook</a></li>
            <li><a href="#">Instagram</a></li>
          </ul>
        </div>
        {/* Quick Links */}
        <div className={styles.footerSection}>
          <h4>Genveje</h4>
          <ul className={styles.footerLinks}>
            <li><a href="#">Forside</a></li>
            <li><a href="#">Bestil online</a></li>
            <li><a href="#">Om os</a></li>
          </ul>
        </div>
        {/* Opening Hours */}
        <div className={styles.footerSection}>
          <h4>Kontakt</h4>
          <p><strong>Åbningstider</strong></p>
          <p>Man–Fre: 11.00 – 20.00</p>
          <p>Lør–Søn: 12.00 – 20.00</p>
          <a href="#">Privatlivspolitik</a>
        </div>

        
        {/* <p>
          &copy; {new Date().getFullYear()} Meal Sharing. All rights reserved.
        </p> */}
      </footer>
      
    </div>
  );
}

export default Footer;
