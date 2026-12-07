export function ContactEmail({ email }: { email: string }) {
  const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(email)}`;

  return <a href={gmailUrl} target="_blank" rel="noopener noreferrer">
    {email}<span className="sr-only"> (opens Gmail Compose in a new tab)</span>
  </a>;
}
