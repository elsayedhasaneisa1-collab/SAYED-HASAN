import { FormEvent, useState } from 'react';
import { Icon } from '../../lib/icons';
import { cfg, getSection, getVisibleSocials } from '../../lib/portfolio';
import { MonoLabel, Reveal } from '../ui';

export default function Contact() {
  const section = getSection('contact');
  const socials = getVisibleSocials();
  const form = cfg.contact.form;
  const [sent, setSent] = useState(false);
  const [values, setValues] = useState({ name: '', email: '', message: '' });

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const subject = encodeURIComponent(`${cfg.contact.kicker} — ${values.name || cfg.personal.shortName}`);
    const body = encodeURIComponent(`${values.message}\n\n${form.nameLabel}: ${values.name}\n${form.emailLabel}: ${values.email}`);
    window.location.href = `mailto:${cfg.personal.email}?subject=${subject}&body=${body}`;
    setSent(true);
    window.setTimeout(() => setSent(false), 5000);
  };

  return (
    <section id={section.id} className="section-shell relative overflow-hidden">
      <div className="pointer-events-none absolute -right-[10%] top-[12%] h-[min(55vw,650px)] w-[min(55vw,650px)] rounded-full bg-[var(--glow-blue)] opacity-40 blur-[120px]" />
      <div className="shell relative">
        <Reveal>
          <div className="eyebrow mb-10"><span>{section.eyebrow}</span><span className="eyebrow-dot" /></div>
        </Reveal>

        <div className="grid gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-20">
          <div>
            <Reveal delay={0.08}>
              <p className="font-mono text-[0.66rem] uppercase tracking-[0.2em] text-[var(--primary)]">{cfg.contact.kicker}</p>
              <h2 className="mt-5 font-display text-[clamp(3rem,8.5vw,8.5rem)] font-semibold uppercase leading-[0.85] tracking-[var(--display-tracking)]">
                {cfg.contact.headline}
                <span className="block text-accent">{cfg.contact.headlineAccent}</span>
              </h2>
              <p className="mt-9 max-w-xl text-[1rem] leading-relaxed text-[var(--text-muted)]">{cfg.contact.description}</p>
            </Reveal>

            <Reveal delay={0.18} className="mt-10 flex flex-wrap gap-3">
              <a href={`mailto:${cfg.personal.email}`} className="btn btn-primary">
                <span>{cfg.contact.emailLabel}</span>
                <Icon name="ArrowUpRight" size={16} />
              </a>
              <a href={`https://wa.me/${cfg.personal.whatsapp}`} target="_blank" rel="noopener noreferrer" className="btn btn-outline">
                <span>{cfg.contact.whatsappLabel}</span>
                <Icon name="MessageCircle" size={16} />
              </a>
            </Reveal>

            <Reveal delay={0.26} className="mt-12 border-t border-[var(--border)] pt-7">
              <MonoLabel>{cfg.contact.socialLabel}</MonoLabel>
              <div className="mt-4 flex flex-wrap gap-2">
                {socials.map((social) => (
                  <a
                    key={social.id}
                    href={social.url}
                    target={social.url.startsWith('http') ? '_blank' : undefined}
                    rel="noopener noreferrer"
                    className="tag px-4 py-2"
                  >
                    <Icon name={social.icon} size={13} />
                    {social.label}
                  </a>
                ))}
              </div>
              <p className="mt-6 font-mono text-[0.62rem] uppercase tracking-[0.14em] text-[var(--text-faint)]">{cfg.contact.responseNote}</p>
            </Reveal>
          </div>

          {form.enabled && (
            <Reveal delay={0.2}>
              <form onSubmit={onSubmit} className="hairline rounded-[var(--radius)] bg-[color-mix(in_srgb,var(--surface)_70%,transparent)] p-6 backdrop-blur-xl md:p-9">
                <div className="space-y-7">
                  <label className="block">
                    <MonoLabel>{form.nameLabel}</MonoLabel>
                    <input
                      className="field mt-2"
                      type="text"
                      name="name"
                      required
                      placeholder={form.namePlaceholder}
                      value={values.name}
                      onChange={(e) => setValues((v) => ({ ...v, name: e.target.value }))}
                    />
                  </label>
                  <label className="block">
                    <MonoLabel>{form.emailLabel}</MonoLabel>
                    <input
                      className="field mt-2"
                      type="email"
                      name="email"
                      required
                      placeholder={form.emailPlaceholder}
                      value={values.email}
                      onChange={(e) => setValues((v) => ({ ...v, email: e.target.value }))}
                    />
                  </label>
                  <label className="block">
                    <MonoLabel>{form.messageLabel}</MonoLabel>
                    <textarea
                      className="field mt-2 min-h-32 resize-y"
                      name="message"
                      required
                      placeholder={form.messagePlaceholder}
                      value={values.message}
                      onChange={(e) => setValues((v) => ({ ...v, message: e.target.value }))}
                    />
                  </label>
                </div>
                <button type="submit" className="btn btn-primary mt-9 w-full">
                  <span>{sent ? form.successLabel : form.submitLabel}</span>
                  <Icon name={sent ? 'Check' : 'Send'} size={16} />
                </button>
                <p className="mt-5 text-center font-mono text-[0.6rem] uppercase tracking-[0.14em] text-[var(--text-faint)]">
                  {cfg.personal.email}
                </p>
              </form>
            </Reveal>
          )}
        </div>
      </div>
    </section>
  );
}
