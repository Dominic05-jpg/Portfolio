import { profile } from '../data/profile';
import { SocialLinks } from './SocialLinks';

export function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__inner">
        <div>
          <p className="footer__name">{profile.name}</p>
          <a className="footer__email" href={`mailto:${profile.email}`}>
            {profile.email}
          </a>
        </div>
        <SocialLinks />
      </div>
      <div className="container footer__bottom">
        <p>
          © {new Date().getFullYear()} {profile.name}. All rights reserved.
        </p>
        <p>The best thing we have right now is life, being alive is the foundation of everything.</p>
      </div>
    </footer>
  );
}
