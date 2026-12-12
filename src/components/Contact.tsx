import type { FormEvent } from 'react';
import { FaArrowRight } from 'react-icons/fa6';
import { profile, socials } from '../data/profile';
import { Reveal } from './Reveal';

function handleSubmit(event: FormEvent<HTMLFormElement>) {
  event.preventDefault();
  const formData = new FormData(event.currentTarget);
  const name = String(formData.get('name') ?? '');
  const email = String(formData.get('email') ?? '');
  const message = String(formData.get('message') ?? '');
  const subject = encodeURIComponent(`Portfolio inquiry from ${name}`);
  const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${message}`);

  window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
}

export function Contact() {
  return (
    <section id="contact" className="section contact" aria-labelledby="contact-title">
      <div className="contact__heading">
        <p className="contact__eyebrow">CONTACT / 01</p>
        <h2 id="contact-title">
          Have a project or opportunity?
          <span>Let&apos;s talk.</span>
        </h2>
        <p className="contact__intro">
          I&apos;m open to learning, collaborating, and discussing opportunities in IT.
          Send me a message and I&apos;ll get back to you.
        </p>
      </div>

      <div className="contact__grid">
        <Reveal className="card contact__panel">
          <h3>Reach me directly</h3>
          <dl className="contact__details">
            <div>
              <dt>Email</dt>
              <dd>
                <a href={`mailto:${profile.email}`}>{profile.email}</a>
              </dd>
            </div>
            <div>
              <dt>Location</dt>
              <dd>{profile.location}</dd>
            </div>
          </dl>
          <ul className="contact__social-links" aria-label="Social profiles">
            {socials.map(({ label, href }) => (
              <li key={label}>
                <a href={href} target="_blank" rel="noopener noreferrer">
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </Reveal>

        <Reveal className="card contact__panel">
          <h3>Or send a message</h3>
          <form className="contact__form" onSubmit={handleSubmit}>
            <label>
              Name
              <input name="name" type="text" autoComplete="name" required />
            </label>
            <label>
              Email
              <input name="email" type="email" autoComplete="email" required />
            </label>
            <label>
              Message
              <textarea name="message" rows={5} required />
            </label>
            <button className="btn btn--primary" type="submit">
              <span className="btn__icon" aria-hidden="true"><FaArrowRight /></span>
              <span>Send message</span>
            </button>
            <p className="contact__note" role="status">
              This opens your email app with the message filled in.
            </p>
          </form>
        </Reveal>
      </div>
    </section>
  );
}
