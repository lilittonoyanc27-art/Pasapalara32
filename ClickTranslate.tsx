import React, { useState } from 'react';
import { Volume2 } from 'lucide-react';
import { speakSpanish } from './storage';

interface ClickTranslateProps {
  es: string;
  hy: string;
  className?: string;
  hyClassName?: string;
  inline?: boolean;
  showAudio?: boolean;
  onOpen?: () => void;
  forceOpen?: boolean;
  children?: React.ReactNode;
}

export const ClickTranslate: React.FC<ClickTranslateProps> = ({
  es,
  hy,
  className = '',
  hyClassName = '',
  inline = false,
  showAudio = false,
  onOpen,
  forceOpen,
  children,
}) => {
  const [localOpen, setLocalOpen] = useState(false);
  const isOpen = forceOpen !== undefined ? forceOpen : localOpen;

  const handleToggle = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (forceOpen !== undefined) {
      if (!forceOpen && onOpen) onOpen();
      return;
    }
    const next = !localOpen;
    setLocalOpen(next);
    if (next && onOpen) onOpen();
  };

  if (inline) {
    return (
      <span className="inline-block align-baseline">
        <button
          type="button"
          onClick={handleToggle}
          title="Haz clic para ver la traducción al armenio"
          className={`text-left cursor-pointer underline decoration-sky-400/40 decoration-dotted underline-offset-4 hover:decoration-amber-300 transition-colors ${className}`}
        >
          {children ?? es}
        </button>
        {isOpen && hy && (
          <span
            className={`block mt-1.5 text-base font-armenian text-amber-100 bg-[#0b2152]/95 border border-amber-300/35 rounded-xl px-3.5 py-2 shadow-inner animate-reveal ${hyClassName}`}
          >
            {hy}
          </span>
        )}
      </span>
    );
  }

  return (
    <div className="group/tr">
      <div className="flex items-start gap-2.5">
        <button
          type="button"
          onClick={handleToggle}
          title="Haz clic para ver la traducción al armenio"
          className={`flex-1 text-left cursor-pointer rounded-lg transition-colors hover:text-sky-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-300/80 ${className}`}
        >
          {children ?? es}
        </button>
        {showAudio && (
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              speakSpanish(es);
            }}
            aria-label="Escuchar pronunciación en español"
            title="Escuchar en español"
            className="shrink-0 p-2 rounded-xl text-sky-300 hover:text-slate-950 hover:bg-amber-300 transition-colors cursor-pointer"
          >
            <Volume2 className="w-4 h-4" />
          </button>
        )}
      </div>
      {isOpen && hy && (
        <div
          className={`mt-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-[#0b2358]/95 to-[#1b1954]/95 border border-amber-300/35 text-amber-100 font-armenian text-base leading-relaxed shadow-inner animate-reveal ${hyClassName}`}
        >
          {hy}
        </div>
      )}
    </div>
  );
};
