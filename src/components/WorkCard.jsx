import { ArrowUpRight } from 'lucide-react';

export default function WorkCard({ item }) {
  const Icon = item.icon;

  return (
    <article className="work-card">
      <span className="icon-badge" aria-hidden="true">
        <Icon size={27} strokeWidth={1.8} />
      </span>
      <h3>{item.title}</h3>
      <p>{item.text}</p>
      <a href="#contact" className="text-link">
        Support this work <ArrowUpRight size={16} />
      </a>
    </article>
  );
}
