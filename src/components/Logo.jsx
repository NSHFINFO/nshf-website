import { HeartHandshake } from 'lucide-react';
import { organization } from '../data/siteData';

export default function Logo({ light = false }) {
  return (
    <a className={`brand ${light ? 'brand--light' : ''}`} href="#home" aria-label={`${organization.name} home`}>
      <span className="brand__mark" aria-hidden="true">
        <HeartHandshake size={27} strokeWidth={1.9} />
      </span>
      <span className="brand__text">
        <strong>Nani Ko Sapana</strong>
        <small>Humanity Foundation</small>
      </span>
    </a>
  );
}
