import ContactForm from '../components/ContactForm';

export default function Contact() {
  return (
    <div className="page-width section-space contact-layout">
      <div>
        <p className="eyebrow">Professional inquiries</p>
        <h2 id="contact-heading">Contact</h2>
        <p>
          I’m seeking new graduate software engineering roles following my
          December 2026 graduation.
        </p>
        <a className="contact-email" href="mailto:rohanshi@usc.edu">
          rohanshi@usc.edu
        </a>
        <a
          className="text-link"
          href="https://linkedin.com/in/rohanshinde24"
          target="_blank"
          rel="noreferrer"
        >
          LinkedIn
        </a>
      </div>
      <ContactForm />
    </div>
  );
}
