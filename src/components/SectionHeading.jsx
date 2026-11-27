import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";

export function SectionHeading({ eyebrow, title, link, to = "/items" }) {
  return (
    <div className="section-heading">
      <div>
        <p className="eyebrow">{eyebrow}</p>
        <h2>{title}</h2>
      </div>
      {link && (
        <Link className="text-link" to={to}>
          {link}
          <ArrowUpRight size={16} />
        </Link>
      )}
    </div>
  );
}
