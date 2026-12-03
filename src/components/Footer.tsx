import { cfg, getVisibleSections, getVisibleSocials } from '../lib/portfolio';
import { Icon } from '../lib/icons';
import { MonoLabel } from './ui';

export default function Footer() {
  const firstSection = getVisibleSections()[0]?.id ?? 'home';
  const socials = getVisibleSocials();

  return (
    <footer className="relative z-10 border-t border-[var(--border)]">
      <div className="shell py-12">
        <div className="flex flex-col gap-9 md:flex-row md:items-start md:justify-between">
          <div className="flex items-center gap-4">
            <span className="logo-chip h-12 w-12">
              <img src={cfg.assets.logo} alt={cfg.assets.logoAlt} width={48} height={48} loading="lazy" />
            </span>
            <div>
              <div className="font-display text-[1.05rem] font-semibold tracking-tight">{cfg.personal.fullName}</div>
              <div className="font-mono text-[0.6rem] uppercase tracking-[0.15em] text-[var(--text-faint)]">{cfg.personal.role}</div>
            </div>
          </div>

          <div className="flex flex-wrap gap-2">
            {socials.map((social) => (
              <a
                key={social.id}
                href={social.url}
                target={social.url.startsWith('http') ? '_blank' : undefined}
                rel="noopener noreferrer"
                className="tag px-4 py-2"
                aria-label={social.label}
              >
                <Icon name={social.icon} size={13} />
                {social.label}
              </a>
            ))}
          </div>

          <button
            type="button"
            onClick={() => document.getElementById(firstSection)?.scrollIntoView({ behavior: 'smooth' })}
            className="group flex items-center gap-3 self-start font-mono text-[0.62rem] uppercase tracking-[0.16em] text-[var(--text-muted)]"
          >
            {cfg.footer.backToTopLabel}
            <span className="grid h-9 w-9 place-items-center rounded-full border border-[var(--border)] transition-all group-hover:-translate-y-1 group-hover:border-[var(--primary)]">
              <Icon name="ArrowUpRight" size={14} />
            </span>
          </button>
        </div>

        <div className="mt-10 flex flex-col gap-4 border-t border-[var(--border)] pt-7 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between">
          <MonoLabel>{cfg.footer.copyright}</MonoLabel>
          <MonoLabel>{cfg.footer.tagline}</MonoLabel>
          <MonoLabel>{cfg.footer.builtWith}</MonoLabel>
          {cfg.footer.sourceZip.visible && (
            <a href={cfg.footer.sourceZip.url} download className="tag self-start px-4 py-2">
              <Icon name="ArrowDown" size={13} />
              {cfg.footer.sourceZip.label}
            </a>
          )}
        </div>
      </div>
    </footer>
  );
}
