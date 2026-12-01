import { useRef, useState } from 'react';

export default function ContactForm() {
  const formRef = useRef(null);
  const [status, setStatus] = useState('idle');
  const endpoint = process.env.REACT_APP_FORMSPREE_ENDPOINT;
  const onSubmit = async (event) => {
    event.preventDefault();
    if (status === 'sending') return;
    setStatus('sending');
    const data = new FormData(formRef.current);
    try {
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: {
          Accept: 'application/json',
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          name: data.get('user_name'),
          email: data.get('user_email'),
          message: data.get('message'),
        }),
      });
      if (!response.ok) throw new Error('Message rejected');
      setStatus('sent');
      formRef.current.reset();
    } catch {
      setStatus('error');
    }
  };
  if (!endpoint)
    return (
      <div className="contact-note">
        <h3>Email inquiries</h3>
        <p>Please include the role or project details in your message.</p>
        <a
          className="button-primary"
          href="mailto:rohanshi@usc.edu?subject=Portfolio%20inquiry"
        >
          Send email
        </a>
      </div>
    );
  return (
    <form className="contact-form" ref={formRef} onSubmit={onSubmit}>
      <div className="form-pair">
        <label htmlFor="contact-name">
          Name
          <input
            id="contact-name"
            name="user_name"
            autoComplete="name"
            required
          />
        </label>
        <label htmlFor="contact-email">
          Email
          <input
            id="contact-email"
            name="user_email"
            type="email"
            autoComplete="email"
            required
          />
        </label>
      </div>
      <label htmlFor="contact-message">
        Message
        <textarea id="contact-message" name="message" rows="4" required />
      </label>
      <button
        className="button-primary"
        type="submit"
        disabled={status === 'sending'}
      >
        {status === 'sending' ? 'Sending…' : 'Send message'}
      </button>
      <p role="status" aria-live="polite">
        {status === 'sent'
          ? 'Message sent.'
          : status === 'error'
            ? 'The message could not be sent. Please try again or email rohanshi@usc.edu.'
            : ''}
      </p>
    </form>
  );
}
