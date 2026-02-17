import React from "react";
import styles from "./footer.module.css";

function Footer() {
  return (
    <div className={styles.footerContainer}>
      <footer className={styles.footer}>
        <div className={styles.footerContent}>
          
          {/* Section 1 */}
          <div className={styles.footerSection}>
            <h3 className={styles.sectionTitle}>Contact</h3>
            <p>📞 +45 60 68 62 27</p>
            <p>✉️ info@goodFood.dk</p>
            <p>📍 Ro'stov, 4000 Roskilde</p>
          </div>

          {/* Section 2 */}
          <div className={styles.footerSection}>
            <h3 className={styles.sectionTitle}>Follow us</h3>
            <ul className={styles.footerLinks}>
              <li><a href="#">Facebook</a></li>
              <li><a href="#">Instagram</a></li>
            </ul>
          </div>

          {/* Section 3 */}
          <div className={styles.footerSection}>
            <h3 className={styles.sectionTitle}>Quick Links</h3>
            <ul className={styles.footerLinks}>
              <li><a href="/">Front</a></li>
              <li><a href="/all-meals">Order online</a></li>
              <li><a href="#">About us</a></li>
            </ul>
          </div>

          {/* Section 4 */}
          <div className={styles.footerSection}>
            <h3 className={styles.sectionTitle}>Opening Hours</h3>
            <p>Mon–Fri: 11.00 – 20.00</p>
            <p>Sat–Sun: 12.00 – 20.00</p>
            <a href="#" className={styles.privacyLink}>Privacy Policy</a>
          </div>
        </div>

        {/* Copyright */}
        <div className={styles.copyrightContainer}>
          <p>
            &copy; {new Date().getFullYear()} Good Food. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}

export default Footer;