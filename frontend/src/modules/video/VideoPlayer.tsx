import { getVideoSource } from './source';

export function VideoPlayer({ url, title }: { url?: string | null; title: string }) {
  const source = url ? getVideoSource(url) : null;
  if (!source) return null;

  const label = `Видео к материалу «${title}»`;
  return (
    <div className="contentVideo">
      {source.kind === 'file' ? (
        <video src={source.src} controls playsInline preload="none" aria-label={label} />
      ) : (
        <iframe
          src={source.src}
          title={label}
          loading="lazy"
          referrerPolicy="strict-origin-when-cross-origin"
          allow="encrypted-media; picture-in-picture"
          allowFullScreen
        />
      )}
      <a href={source.href} target="_blank" rel="noreferrer">Открыть видео отдельно</a>
    </div>
  );
}
