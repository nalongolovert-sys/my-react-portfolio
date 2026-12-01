
function Expertise({ language }) {
  const isFrench = language === "FR";

  const skillCategories = [
    {
      title: isFrench ? "Programmation & Développement" : "Programming & Development",
      skills: ["HTML", "CSS", "JavaScript", "C", "Java", "React"]
    },
    {
      title: isFrench ? "Design graphique" : "Design",
      skills: ["Adobe Photoshop", "Adobe Illustrator", "Graphic Design"]
    },
    {
      title: isFrench ? "Outils & Technologies" : "Tools & Technologies",
      skills: ["VS Code", "Git", "GitHub", "Problem Solving"]
    }
  ];

  return (
    <section className="skills" id="skills">
      <div className="section-heading">
        <p className="section-label">
          {isFrench ? "MON EXPERTISE" : "MY EXPERTISE"}
        </p>

        <h2>
          {isFrench ? "Compétences & Technologies" : "Skills & Technologies"}
          <span>.</span>
        </h2>

        <p className="section-description">
          {isFrench
            ? "Les technologies et outils que j'utilise pour apprendre et réaliser des projets."
            : "Technologies and tools I use while learning and building projects."}
        </p>
      </div>

      <div className="skills-grid">
        {skillCategories.map((category) => (
          <div className="skill-card" key={category.title}>
            <h3>{category.title}</h3>

            <div className="skill-list">
              {category.skills.map((skill) => (
                <span key={skill}>{skill}</span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Expertise;
