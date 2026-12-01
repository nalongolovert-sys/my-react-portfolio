
import profile from "../assets/images/mypic.jpg";

function Hero({ language }) {
  const isFrench = language === "FR";

  return (
    <section className="hero" id="home">
      <div className="hero-content">

        <p className="hero-greeting">
          {isFrench ? "BONJOUR, JE SUIS" : "HELLO, I'M"}
        </p>

        <h1>NALONGO LOVERT MOSAKA</h1>

        <h2>
          {isFrench
            ? "Développeur Web & Graphiste"
            : "Web Developer & Graphic Designer"}
        </h2>

        <p className="hero-description">
          {isFrench
            ? "Je suis un développeur et graphiste passionné qui apprend à créer des expériences numériques modernes. J'aime transformer des idées en produits beaux et fonctionnels grâce au code et à la créativité."
            : "I am a passionate developer and graphic designer learning to build modern digital experiences. I enjoy turning ideas into beautiful and functional products through code and creativity."}
        </p>

        <div className="hero-actions">
          <a href="#projects" className="primary-btn">
            {isFrench ? "Voir mes projets" : "View My Projects"}
          </a>

          <a href="#contact" className="secondary-btn">
            {isFrench ? "Me contacter" : "Contact Me"}
          </a>
        </div>

      </div>

      <div className="hero-image">
        <img src={profile} alt="Nalongo Lovert Mosaka" />
      </div>
    </section>
  );
}

export default Hero;
