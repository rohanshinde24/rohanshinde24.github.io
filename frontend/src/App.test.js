import {
  fireEvent,
  render,
  screen,
  waitFor,
  within,
} from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import Projects from './pages/Projects';
import ContactForm from './components/ContactForm';

const endpointBeforeTests = process.env.REACT_APP_FORMSPREE_ENDPOINT;
const fetchBeforeTests = global.fetch;
afterEach(() => {
  if (endpointBeforeTests === undefined)
    delete process.env.REACT_APP_FORMSPREE_ENDPOINT;
  else process.env.REACT_APP_FORMSPREE_ENDPOINT = endpointBeforeTests;
  global.fetch = fetchBeforeTests;
});

test('project details keep keyboard focus inside the dialog and return it on Escape', async () => {
  render(<Projects />);
  const trigger = screen.getByRole('button', { name: 'Read about LedgerFlow' });
  userEvent.click(trigger);
  const dialog = screen.getByRole('dialog', { name: 'LedgerFlow' });
  const close = within(dialog).getByRole('button', {
    name: 'Close project details',
  });
  const source = within(dialog).getByRole('link', { name: 'View on GitHub' });
  expect(close).toHaveFocus();
  expect(document.body.style.overflow).toBe('hidden');
  userEvent.tab({ shift: true });
  expect(source).toHaveFocus();
  userEvent.tab();
  expect(close).toHaveFocus();
  fireEvent.keyDown(window, { key: 'Escape' });
  expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
  await waitFor(() => expect(trigger).toHaveFocus());
  expect(document.body.style.overflow).not.toBe('hidden');
});

test('a failed contact submission preserves the message and allows a successful retry', async () => {
  process.env.REACT_APP_FORMSPREE_ENDPOINT = 'https://formspree.io/f/test-only';
  global.fetch = jest
    .fn()
    .mockResolvedValueOnce({ ok: false })
    .mockResolvedValueOnce({ ok: true });
  render(<ContactForm />);
  userEvent.type(screen.getByLabelText('Name'), 'Test Sender');
  userEvent.type(screen.getByLabelText('Email'), 'sender@example.com');
  userEvent.type(screen.getByLabelText('Message'), 'A test message');
  userEvent.click(screen.getByRole('button', { name: 'Send message' }));
  await screen.findByText(/could not be sent/);
  expect(screen.getByLabelText('Message')).toHaveValue('A test message');
  userEvent.click(screen.getByRole('button', { name: 'Send message' }));
  await screen.findByText('Message sent.');
  expect(screen.getByLabelText('Message')).toHaveValue('');
  expect(global.fetch).toHaveBeenCalledTimes(2);
  expect(JSON.parse(global.fetch.mock.calls[1][1].body)).toEqual({
    name: 'Test Sender',
    email: 'sender@example.com',
    message: 'A test message',
  });
});

test('contact stays usable through email when no form endpoint is configured', () => {
  delete process.env.REACT_APP_FORMSPREE_ENDPOINT;
  render(<ContactForm />);
  expect(screen.getByRole('link', { name: 'Send email' })).toHaveAttribute(
    'href',
    'mailto:rohanshi@usc.edu?subject=Portfolio%20inquiry'
  );
  expect(
    screen.queryByRole('button', { name: 'Send message' })
  ).not.toBeInTheDocument();
});
