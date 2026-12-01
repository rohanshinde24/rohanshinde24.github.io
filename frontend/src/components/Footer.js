export default function Footer() {
  return (
    <footer className="page-width site-footer">
      <p>© {new Date().getFullYear()} Rohan Shinde</p>
      <div>
        <a
          href="https://github.com/rohanshinde24"
          target="_blank"
          rel="noreferrer"
        >
          GitHub
        </a>
        <a
          href="https://linkedin.com/in/rohanshinde24"
          target="_blank"
          rel="noreferrer"
        >
          LinkedIn
        </a>
        <a href="/resume">Resume</a>
        <a href="#home">Back to top</a>
      </div>
    </footer>
  );
}
