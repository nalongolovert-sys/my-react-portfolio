
import student from "../assets/images/student.png";
import calculator from "../assets/images/S1.png";
import flyer from "../assets/images/flyer.png";
import izas from "../assets/images/IZAS LOGO.jpg";

function Projects({ language }) {
  const isFrench = language === "FR";

  const projects = [
    {
      number: "01",
      name: isFrench ? "Système de Gestion des Étudiants" : "Student Management System",
      category: isFrench ? "DÉVELOPPEMENT JAVA" : "JAVA DEVELOPMENT",
      description: isFrench
        ? "Une application Java conçue pour gérer les informations des étudiants et simplifier la gestion de leurs dossiers."
        : "A Java application designed to manage student information and simplify student record management.",
      technologies: ["Java", "OOP"],
      image: student,
    },
    {
      number: "02",
      name: "LOVO Calculator",
      category: isFrench ? "DÉVELOPPEMENT C" : "C DEVELOPMENT",
      description: isFrench
        ? "Une application de calculatrice développée avec le langage C et GTK."
        : "A calculator application developed using C programming and GTK.",
      technologies: ["C", "GTK"],
      image: calculator,
    },
    {
      number: "03",
      name: isFrench ? "Design Graphique" : "Graphic Design",
      category: isFrench ? "DESIGN GRAPHIQUE" : "GRAPHIC DESIGN",
      description: isFrench
        ? "Des créations visuelles réalisées à l'aide d'outils professionnels de design graphique."
        : "Creative visual designs developed using graphic design tools.",
      technologies: ["Photoshop", "Illustrator"],
      image: flyer,
    },
    {
      number: "04",
      name: "IZAS Branding",
      category: isFrench ? "IDENTITÉ VISUELLE" : "BRAND DESIGN",
      description: isFrench
        ? "Un projet de création d'identité visuelle et de branding."
        : "A visual identity and branding design project.",
      technologies: ["Logo Design", "Illustrator"],
      image: izas,
    },
  ];

  return (
    <section className="projects" id="projects">
      <div className="section-heading">
        <p className="section-label">
          {isFrench ? "MON PORTFOLIO" : "MY PORTFOLIO"}
        </p>

        <h2>
          {isFrench ? "Projets sélectionnés" : "Selected Projects"}
          <span>.</span>
        </h2>

        <p className="section-description">
          {isFrench
            ? "Quelques projets que j'ai réalisés et des idées que je transforme en réalité."
            : "Some of the projects I've built and the ideas I'm bringing to life."}
        </p>
      </div>

      <div className="projects-grid">
        {projects.map((project) => (
          <article className="project-card" key={project.number}>
            <div className="project-image">
              <span className="project-number">{project.number}</span>
              <img src={project.image} alt={project.name} />
            </div>

            <div className="project-info">
              <p className="project-category">{project.category}</p>

              <div className="project-title-row">
                <h3>{project.name}</h3>

                <span className="project-status completed">
                  {isFrench ? "Terminé" : "Completed"}
                </span>
              </div>

              <p className="project-description">
                {project.description}
              </p>

              <div className="project-technologies">
                {project.technologies.map((technology) => (
                  <span key={technology}>{technology}</span>
                ))}
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

export default Projects;
