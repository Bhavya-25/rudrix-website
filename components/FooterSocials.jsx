import { footer } from '@/data/footer';

// Icon buttons (each SVG in /public/social already includes its dark rounded tile).
// Only profiles with a real URL are shown; entries with href '#' stay hidden until a real profile URL is added in data/footer.js.
export default function FooterSocials() {
  return (
    <ul className="flex flex-wrap items-center justify-center gap-3" aria-label="Social links">
      {footer.socials.filter((s) => s.href && s.href !== '#').map((s) => {
        return (
          <li key={s.id}>
            <a
              href={s.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Rudrix on ${s.label}`}
              className="block h-[52px] w-[52px] overflow-hidden rounded-[14px] transition-transform duration-[250ms] hover:-translate-y-0.5 hover:scale-105 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={`/social/${s.id}.svg`} alt="" width={52} height={52} draggable={false} className="h-full w-full" />
            </a>
          </li>
        );
      })}
    </ul>
  );
}
