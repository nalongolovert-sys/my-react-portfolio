
function Footer({ language }) {
    const isFrench = language === "FR";
  
    return (
      <footer className="footer">
        <div className="footer-container">
  
          <h3>NALONGO LOVERT MOSAKA</h3>
  
          <p>
            {isFrench
              ? "Futur ingénieur logiciel & graphiste."
              : "Aspiring Software Engineer & Graphic Designer."}
          </p>
  
          <div className="footer-links">
            <a href="#home">{isFrench ? "Accueil" : "Home"}</a>
            <a href="#about">{isFrench ? "À propos" : "About"}</a>
            <a href="#skills">{isFrench ? "Compétences" : "Skills"}</a>
            <a href="#projects">{isFrench ? "Projets" : "Projects"}</a>
            <a href="#contact">{isFrench ? "Contact" : "Contact"}</a>
          </div>
  
          <div className="footer-socials">
            <a
              href="https://github.com/nalongolovert-sys"
              target="_blank"
              rel="noopener noreferrer"
            >
              GitHub
            </a>
  
            <a href="mailto:nalongolovert@gmail.com">
              {isFrench ? "E-mail" : "Email"}
            </a>
  
            <a
              href="https://wa.me/237678922604"
              target="_blank"
              rel="noopener noreferrer"
            >
              WhatsApp
            </a>
          </div>
  
          <div className="footer-bottom">
            <p>
              © {new Date().getFullYear()} Nalongo Lovert Mosaka.{" "}
              {isFrench ? "Tous droits réservés." : "All rights reserved."}
            </p>
          </div>
  
        </div>
      </footer>
    );
  }
  
  export default Footer;
  