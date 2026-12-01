
function Contact({ language }) {
  const isFrench = language === "FR";

  return (
    <section className="contact" id="contact">
      <div className="contact-container">

        <p className="section-label">
          {isFrench ? "RESTONS EN CONTACT" : "GET IN TOUCH"}
        </p>

        <h2>
          {isFrench ? "Travaillons ensemble" : "Let's Work Together"}
          <span>.</span>
        </h2>

        <p className="contact-description">
          {isFrench
            ? "Vous avez un projet, une idée ou une opportunité ? N'hésitez pas à me contacter. Je serais ravi d'échanger avec vous."
            : "Have a project, an idea, or an opportunity? Feel free to contact me. I'd be happy to hear from you."}
        </p>

        <div className="contact-buttons">
          <a
            href="mailto:nalongolovert@gmail.com"
            className="contact-button"
          >
            {isFrench ? "M'envoyer un e-mail" : "Send Me an Email"}
          </a>

          <a
            href="https://wa.me/237678922604"
            target="_blank"
            rel="noopener noreferrer"
            className="whatsapp-button"
          >
            {isFrench ? "Me contacter sur WhatsApp" : "Contact Me on WhatsApp"}
          </a>
        </div>

        <p className="contact-email">
          nalongolovert@gmail.com
        </p>

        <p className="contact-email">
          WhatsApp : +237 678 922 604
        </p>

      </div>
    </section>
  );
}

export default Contact;
