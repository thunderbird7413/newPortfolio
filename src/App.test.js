import { fireEvent, render, screen, waitFor, within } from '@testing-library/react';
import App from './App';

beforeAll(() => {
  global.IntersectionObserver = class IntersectionObserver {
    observe() {}
    unobserve() {}
    disconnect() {}
  };
});

test('renders the portfolio hero', () => {
  render(<App />);
  expect(screen.getByText(/ideas become/i)).toBeInTheDocument();
  expect(screen.getByRole('link', { name: /explore selected work/i })).toBeInTheDocument();
  expect(screen.getByRole('link', { name: /open resume in a new tab/i })).toHaveAttribute(
    'href',
    '/Vinayak-Jat-Resume.pdf'
  );
  expect(screen.getByRole('img', { name: 'Vinayak Jat' })).toHaveAttribute(
    'src',
    '/Professional%20Photo.jpeg'
  );
});

test('sends contact messages through Formspree and confirms success', async () => {
  const originalFetch = global.fetch;
  const fetchMock = jest.fn().mockResolvedValue({ ok: true });
  global.fetch = fetchMock;

  try {
    render(<App />);
    fireEvent.change(screen.getByLabelText('What is your name *'), { target: { value: 'Test Sender' } });
    fireEvent.change(screen.getByLabelText('Your email address *'), { target: { value: 'sender@example.com' } });
    fireEvent.change(screen.getByLabelText('Tell us about your project *'), { target: { value: 'A portfolio inquiry' } });
    fireEvent.click(screen.getByRole('button', { name: 'SUBMIT' }));

    await waitFor(() => expect(fetchMock).toHaveBeenCalledTimes(1));
    const [endpoint, options] = fetchMock.mock.calls[0];
    expect(endpoint).toBe('https://formspree.io/f/xkjbqobp');
    expect(options.method).toBe('POST');
    expect(options.body.get('name')).toBe('Test Sender');
    expect(options.body.get('email')).toBe('sender@example.com');
    expect(options.body.get('message')).toBe('A portfolio inquiry');
    expect(options.body.get('_subject')).toBe('Portfolio inquiry from Test Sender');
    expect(await screen.findByText('Thanks! Your message has been sent.')).toBeInTheDocument();
  } finally {
    global.fetch = originalFetch;
  }
});

test('switches toolkit categories and shows related project proof', () => {
  render(<App />);
  const toolkit = within(screen.getByRole('region', { name: /the tools behind the work/i }));

  fireEvent.click(toolkit.getByRole('button', { name: /cloud & devops/i }));

  expect(toolkit.getByRole('button', { name: /cloud & devops/i })).toHaveAttribute('aria-pressed', 'true');
  expect(toolkit.getByText('Skalrhealth.ai')).toBeInTheDocument();
  expect(toolkit.getByText('2')).toBeInTheDocument();
  expect(toolkit.getByText('serverless Azure Functions')).toBeInTheDocument();
});

test('places the resume projects before the existing portfolio projects', () => {
  render(<App />);

  const projectTitles = screen.getAllByRole('article').map((project) => project.getAttribute('aria-label'));

  expect(projectTitles.slice(0, 6)).toEqual([
    'Nasiko',
    'Astrikos',
    'Chalkline',
    'SettleFlow',
    'Ledgerline',
    'Career Path Finder',
  ]);
});

test('uses the matching public screenshots for the resume projects', () => {
  render(<App />);

  const projectImages = {
    Nasiko: '/Nasiko.png',
    Astrikos: '/Astrikos.png',
    Chalkline: '/Chalkline.png',
    SettleFlow: '/SettleFlow.png',
    Ledgerline: '/Ledgerline.png',
  };

  Object.entries(projectImages).forEach(([title, imagePath]) => {
    const project = within(screen.getByRole('article', { name: title }));
    expect(project.getByRole('img', { name: `${title} project screenshot` })).toHaveAttribute('src', imagePath);
  });
});

test('shows the resume project bullets verbatim in the work cards', () => {
  render(<App />);

  expect(screen.getByText(
    'Engineered a 3D geospatial engine using Three.js and GPU instancing achieving 2.2x rendering throughput across 100 buildings and reducing draw calls by 98.6%.'
  )).toBeInTheDocument();
  expect(screen.getByText(
    'Synchronized 200 edits across 10 concurrent editors at 56 ms p95 latency in local tests using server-side ordering 3-tier RBAC and personalized undo/redo.'
  )).toBeInTheDocument();
  expect(screen.getByText(
    'Prevented duplicate credits with idempotency keys and row-level locks. Verified zero incorrect balances across 6,400 synthetic payments in 12 local database benchmark runs.'
  )).toBeInTheDocument();
  expect(screen.getByText(
    'A live, end-to-end web app that processes vendor invoices (PDFs), extracts the data with an LLM, cross-references a purchase-order database, and makes a deterministic approval decision — with a full audit trail for a human to verify the AI\'s work.'
  )).toBeInTheDocument();
  expect(screen.getByRole('link', { name: 'Ledgerline source code' })).toHaveAttribute(
    'href',
    'https://github.com/thunderbird7413/zamp_ai_ps1/tree/master#ledgerline--automated-invoice-decision-engine'
  );
});

test('links projects to the supplied live demos and Nasiko pull request', () => {
  render(<App />);

  const projectLinks = [
    ['Nasiko', 'Nasiko pull request', 'https://github.com/Nasiko-Labs/nasiko/pull/34'],
    ['Astrikos', 'Astrikos live demo', 'https://astrikos-staging-web-oekx.onrender.com/'],
    ['Chalkline', 'Chalkline live demo', 'https://collaborativewhiteboard-2vr4.onrender.com/'],
    ['SettleFlow', 'SettleFlow live demo', 'https://settleflow-4u0w.onrender.com/'],
    ['Ledgerline', 'Ledgerline live demo', 'https://zamp-ai-ps1.onrender.com/'],
    ['Career Path Finder', 'Career Path Finder live demo', 'https://career-path-finder.vercel.app/'],
    ['Apple 2.0', 'Apple 2.0 live demo', 'https://apple-second-gen.vercel.app/'],
    ['McDonald’s 2.0', 'McDonald’s 2.0 live demo', 'https://mcdonalds-second-gen.vercel.app/'],
    ['Cinequest', 'Cinequest live demo', 'https://cinequest.vercel.app/'],
    ['Yagya Industries', 'Yagya Industries live demo', 'https://www.yagyaindustries.com/'],
    ['UBA IITR', 'UBA IITR live demo', 'https://uba.iitr.ac.in/'],
  ];

  projectLinks.forEach(([title, linkName, url]) => {
    const project = within(screen.getByRole('article', { name: title }));
    expect(project.getByRole('link', { name: linkName })).toHaveAttribute('href', url);
  });
});

test('allows project details to be pinned and closed with the card button', () => {
  render(<App />);
  const nasiko = within(screen.getByRole('article', { name: 'Nasiko' }));

  fireEvent.click(nasiko.getByRole('button', { name: 'View Nasiko details' }));
  expect(nasiko.getByRole('button', { name: 'Close Nasiko details' })).toHaveAttribute('aria-expanded', 'true');

  fireEvent.click(nasiko.getByRole('button', { name: 'Close Nasiko details' }));
  expect(nasiko.getByRole('button', { name: 'View Nasiko details' })).toHaveAttribute('aria-expanded', 'false');
});
