
function Navbar({ language, onLanguageChange, onDownloadPDF }) {
  const isFrench = language === "FR";

  return (
    <header className="navbar">
      <a href="#home" className="logo">
        <span className="logo-box">L</span>

        <span className="logo-details">
          <span className="logo-text">
            LG<span className="logo-dot">.</span>
          </span>
          <span className="logo-subtitle">LOVO GRAPHICS</span>
        </span>
      </a>

      <nav className="nav-links">
        <a href="#home">{isFrench ? "Accueil" : "Home"}</a>
        <a href="#projects">{isFrench ? "Projets" : "Projects"}</a>
        <a href="#about">{isFrench ? "À propos" : "About"}</a>
        <a href="#skills">{isFrench ? "Compétences" : "Skills"}</a>
        <a href="#contact">{isFrench ? "Contact" : "Contact"}</a>
      </nav>

      <div className="navbar-actions">
        <div className="language-switch">
          <button
            className={language === "FR" ? "selected" : ""}
            onClick={() => onLanguageChange("FR")}
          >
            FR
          </button>

          <button
            className={language === "EN" ? "selected" : ""}
            onClick={() => onLanguageChange("EN")}
          >
            EN
          </button>
        </div>

        <button className="download-button" onClick={onDownloadPDF}>
          {isFrench ? "Télécharger PDF" : "Download PDF"}
        </button>
      </div>
    </header>
  );
}

export default Navbar;
