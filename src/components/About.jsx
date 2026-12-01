
function About({ language }) {
  const isFrench = language === "FR";

  return (
    <section className="about" id="about">
      <div className="about-container">

        <div className="about-heading">
          <p className="section-label">
            {isFrench ? "APPRENEZ À ME CONNAÎTRE" : "GET TO KNOW ME"}
          </p>

          <h2>
            {isFrench ? "À propos de moi" : "About Me"}
            <span>.</span>
          </h2>
        </div>

        <div className="about-content">
          <p>
            {isFrench ? (
              <>
                Je m'appelle <strong>Nalongo Lovert Mosaka</strong>.
                Je suis un futur ingénieur logiciel et graphiste
                passionné par la technologie et la créativité.
              </>
            ) : (
              <>
                My name is <strong>Nalongo Lovert Mosaka</strong>.
                I am an aspiring Software Engineer and Graphic Designer
                with a passion for technology and creativity.
              </>
            )}
          </p>

          <p>
            {isFrench
              ? "J'ai une formation en génie informatique et je développe continuellement mes compétences en programmation, développement web et conception logicielle."
              : "I have a background in Computer Engineering and I am continuously developing my skills in programming, web development and software design."}
          </p>

          <p>
            {isFrench
              ? "J'aime transformer des idées en solutions numériques pratiques et créer des designs visuels qui communiquent efficacement."
              : "I enjoy transforming ideas into practical digital solutions and creating visual designs that communicate effectively."}
          </p>

          <p>
            {isFrench
              ? "Mon objectif est de devenir un ingénieur logiciel professionnel et un développeur d'applications mobiles tout en créant des projets utiles."
              : "My goal is to become a professional Software Engineer and Mobile Application Developer while building meaningful projects."}
          </p>
        </div>

      </div>
    </section>
  );
}

export default About;
