import { siteConfig } from '../config/siteConfig';

/**
 * Injects colors from `src/config/siteConfig.ts` into `:root` CSS variables
 * so changing a single hex value instantly re-themes every Tailwind utility.
 */
export function applyBrandTheme(): void {
  const root = document.documentElement;
  const { theme, brand } = siteConfig;

  root.style.setProperty('--color-brand-primary', theme.primary);
  root.style.setProperty('--color-brand-primary-hover', theme.primaryHover);
  root.style.setProperty('--color-brand-primary-fg', theme.primaryForeground);
  root.style.setProperty('--color-brand-accent', theme.accent);
  root.style.setProperty('--color-brand-accent-soft', theme.accentSoft);
  root.style.setProperty('--color-brand-bg', theme.background);
  root.style.setProperty('--color-brand-surface', theme.surface);
  root.style.setProperty('--color-brand-surface-alt', theme.surfaceAlt);
  root.style.setProperty('--color-brand-text', theme.text);
  root.style.setProperty('--color-brand-text-muted', theme.textMuted);
  root.style.setProperty('--color-brand-border', theme.border);
  root.style.setProperty('--color-brand-whatsapp', theme.whatsapp);
  root.style.setProperty('--color-brand-whatsapp-hover', theme.whatsappHover);

  document.title = `${brand.name} — ${brand.tagline}`;

  const metaTheme = document.querySelector('meta[name="theme-color"]');
  if (metaTheme) {
    metaTheme.setAttribute('content', theme.primary);
  }
}
