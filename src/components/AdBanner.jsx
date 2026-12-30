import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ChevronLeft, ChevronRight, Megaphone } from 'lucide-react';
import { useFetch } from '../services/api.js';

// Rotating offer banner. Content is managed in Admin > Ad Banners.
export default function AdBanner() {
  const { data } = useFetch('/advertisements');
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  useEffect(() => {
    if (paused || data.length < 2) return undefined;
    const timer = setInterval(() => setIndex((i) => i + 1), 5000);
    return () => clearInterval(timer);
  }, [paused, data.length]);

  if (!data.length) return null;
  const current = ((index % data.length) + data.length) % data.length;
  const ad = data[current];

  return (
    <div className={`ad theme-${ad.theme}`} onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
      <div className="ad-body" key={ad._id}>
        {ad.image ? <img src={ad.image} alt="" /> : <span className="ad-icon"><Megaphone size={34} /></span>}
        <div>
          {ad.badge && <span className="ad-badge">{ad.badge}</span>}
          <h3>{ad.title}</h3>
          <p>{ad.subtitle}</p>
        </div>
        {ad.ctaText && ad.ctaLink && <Link className="btn btn-light" to={ad.ctaLink}>{ad.ctaText}</Link>}
      </div>
      {data.length > 1 && (
        <div className="ad-nav">
          <button aria-label="Previous offer" onClick={() => setIndex(current - 1)}><ChevronLeft size={16} /></button>
          <span>{current + 1} / {data.length}</span>
          <button aria-label="Next offer" onClick={() => setIndex(current + 1)}><ChevronRight size={16} /></button>
        </div>
      )}
    </div>
  );
}
