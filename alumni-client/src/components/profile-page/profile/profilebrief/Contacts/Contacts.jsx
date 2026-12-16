import { FaGithub, FaFacebook, FaLinkedin, FaGlobe } from "react-icons/fa";

const LINKS = [
  { key: "linkedin", label: "LinkedIn", Icon: FaLinkedin },
  { key: "github", label: "GitHub", Icon: FaGithub },
  { key: "portfolio", label: "Website", Icon: FaGlobe },
  { key: "facebook", label: "Facebook", Icon: FaFacebook },
];

export default function Contacts({ contacts }) {
  const shown = LINKS.filter((l) => contacts?.[l.key]?.trim());
  if (!shown.length) return null;

  return (
    <ul className="flex flex-wrap gap-2">
      {shown.map((link) => (
        <li key={link.key}>
          <a
            href={contacts[link.key]}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-8 items-center gap-1.5 rounded-full bg-muted/70 px-3 text-sm font-medium transition-colors hover:bg-primary/10 hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
            <link.Icon aria-hidden="true" className="size-3.5" />
            {link.label}
          </a>
        </li>
      ))}
    </ul>
  );
}
