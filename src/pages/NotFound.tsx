import { Link } from 'react-router-dom';
import { PageShell, PageHero } from '../components/ui';
import { IcArrow } from '../components/icons';

export default function NotFound() {
  return (
    <PageShell>
      <PageHero
        eyebrow="Error 404"
        title="This page doesn't exist."
        intro="The link may be old or mistyped. Everything on the site is one click away from the home page."
      >
        <Link to="/" className="btn-ink">Go to the home page <IcArrow size={16} /></Link>
        <Link to="/contact" className="btn-ghost">Contact us</Link>
      </PageHero>
      <div className="h-24" />
    </PageShell>
  );
}
