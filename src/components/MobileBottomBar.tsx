import { Calendar, MessageSquare } from 'lucide-react';
import { buildWhatsAppUrl } from '../data/clubData';

interface MobileBottomBarProps {
  onBookVisit: () => void;
}

export function MobileBottomBar({ onBookVisit }: MobileBottomBarProps) {
  return (
    <div className="fixed bottom-0 left-0 right-0 z-40 md:hidden bg-surface-container-lowest/95 backdrop-blur-sm border-t border-outline-variant px-4 py-2 grid grid-cols-2 gap-2.5">
      <a
        href={buildWhatsAppUrl(
          'Hola Legends Fit, quiero información sobre membresías VIP'
        )}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center justify-center gap-2 h-11 px-3 rounded bg-secondary text-on-secondary font-label text-label-lg whitespace-nowrap"
      >
        <MessageSquare className="w-4 h-4 shrink-0" aria-hidden="true" />
        <span>WhatsApp</span>
      </a>
      <button
        type="button"
        onClick={onBookVisit}
        className="inline-flex items-center justify-center gap-2 h-11 px-3 rounded bg-primary-container text-on-primary-container font-label text-label-lg whitespace-nowrap cursor-pointer"
      >
        <Calendar className="w-4 h-4 shrink-0" aria-hidden="true" />
        <span>Agendar visita</span>
      </button>
    </div>
  );
}
