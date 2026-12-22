import { CalendarDays, Heart, Image, MapPin, PenLine } from 'lucide-react';
import { useEffect, useState } from 'react';

const NAV_ITEMS = [
  { id: 'couple', label: 'Couple', Icon: Heart },
  { id: 'gallery', label: 'Galleries', Icon: Image },
  { id: 'events', label: 'Date', Icon: CalendarDays },
  { id: 'wedding-detail', label: 'Location', Icon: MapPin },
  { id: 'wishes', label: 'Wishes', Icon: PenLine },
];

export default function QuickNav({ isOpen }) {
  const [activeId, setActiveId] = useState('couple');

  useEffect(() => {
    if (!isOpen) return undefined;

    const handleScroll = () => {
      const probeY = window.scrollY + window.innerHeight * 0.42;
      let current = NAV_ITEMS[0].id;
      for (const item of NAV_ITEMS) {
        const el = document.getElementById(item.id);
        if (el && el.offsetTop <= probeY) {
          current = item.id;
        }
      }
      setActiveId(current);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-0 z-30 flex justify-center pb-4">
      <nav
        aria-label="Navigasi cepat undangan"
        className="pointer-events-auto flex items-center gap-1 rounded-full bg-[#302218] p-2 shadow-[0_0_13px_1px_rgba(184,180,184,0.5)]"
      >
        {NAV_ITEMS.map(({ id, label, Icon }) => {
          const isActive = activeId === id;
          return (
            <a
              key={id}
              href={`#${id}`}
              title={label}
              aria-label={label}
              className={`flex items-center justify-center rounded-full transition-all duration-300 ${
                isActive
                  ? 'gap-1.5 bg-white px-3 py-1.5 text-[#302218]'
                  : 'h-8 w-8 text-white hover:bg-white/10'
              }`}
            >
              <Icon className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              {isActive && (
                <span className="text-[11px] font-semibold leading-none tracking-wide">
                  {label}
                </span>
              )}
            </a>
          );
        })}
      </nav>
    </div>
  );
}
