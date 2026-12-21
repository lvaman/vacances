import { useEffect, useRef, useState } from 'react';
import { fetchWikiSummary } from '../utils/wikiApi';
import { ImageIcon } from 'lucide-react';

interface WikiPhotoProps {
  wikiTitle: string;
  alt: string;
  className?: string;
  eager?: boolean;
}

export default function WikiPhoto({
  wikiTitle,
  alt,
  className = 'h-44 w-full object-cover',
  eager = false,
}: WikiPhotoProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(eager);
  const [src, setSrc] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (eager || inView) return;
    const el = ref.current;
    if (!el || typeof IntersectionObserver === 'undefined') {
      setInView(true);
      return;
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          observer.disconnect();
        }
      },
      { rootMargin: '150px' }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [eager, inView]);

  useEffect(() => {
    if (!inView) return;
    let active = true;
    setLoading(true);
    fetchWikiSummary(wikiTitle).then((summary) => {
      if (!active) return;
      if (summary?.thumbnail) setSrc(summary.thumbnail);
      setLoading(false);
    });
    return () => {
      active = false;
    };
  }, [inView, wikiTitle]);

  return (
    <div ref={ref} className={`relative overflow-hidden bg-slate-100 ${className}`}>
      {src ? (
        <img
          src={src}
          alt={alt}
          loading="lazy"
          decoding="async"
          className="h-full w-full object-cover transition duration-500 hover:scale-[1.03]"
        />
      ) : (
        <div className="flex h-full w-full flex-col items-center justify-center gap-1 bg-gradient-to-br from-slate-100 to-slate-200/70 text-slate-400">
          <ImageIcon className={`h-5 w-5 ${loading ? 'animate-pulse' : ''}`} />
          <span className="text-[10px] font-medium">
            {loading ? 'Chargement…' : 'Photo Wikipedia'}
          </span>
        </div>
      )}
    </div>
  );
}
