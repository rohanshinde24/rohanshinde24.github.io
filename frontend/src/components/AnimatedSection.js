export default function AnimatedSection({ id, children }) {
  return (
    <section id={id} aria-labelledby={`${id}-heading`}>
      {children}
    </section>
  );
}
