import {useState} from 'react';

interface DriveLogoProps {
  fileId: string;
  alt?: string;
}

export function DriveLogo({
  fileId,
  alt = 'State-Level Achievement Survey 2026 – Class 8 Official Logo',
}: DriveLogoProps) {
  const candidateUrls = [
    `https://lh3.googleusercontent.com/d/${fileId}`,
    `https://drive.google.com/thumbnail?id=${fileId}&sz=w1000`,
    `https://drive.google.com/uc?export=view&id=${fileId}`,
  ];

  const [urlIndex, setUrlIndex] = useState(0);
  const [loaded, setLoaded] = useState(false);

  const hasExhausted = urlIndex >= candidateUrls.length;

  const handleError = () => {
    setUrlIndex((prev) => prev + 1);
  };

  return (
    <div className="inline-flex items-center justify-center rounded-2xl bg-white/95 p-3 sm:p-4 shadow-lg ring-1 ring-white/30 backdrop-blur-sm">
      {!hasExhausted ? (
        <img
          src={candidateUrls[urlIndex]}
          alt={alt}
          referrerPolicy="no-referrer"
          onLoad={() => setLoaded(true)}
          onError={handleError}
          className={`h-20 w-auto max-w-[220px] sm:h-24 sm:max-w-[260px] object-contain transition-opacity duration-200 ${
            loaded ? 'opacity-100' : 'opacity-90'
          }`}
        />
      ) : (
        <div
          className="flex h-20 w-20 sm:h-24 sm:w-24 flex-col items-center justify-center rounded-xl bg-slate-100 text-slate-800"
          role="img"
          aria-label={alt}
        >
          <svg
            viewBox="0 0 64 64"
            className="h-12 w-12 text-blue-800"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M32 8L10 18l22 10 22-10L32 8z" />
            <path d="M18 22v14c0 5.5 6.3 10 14 10s14-4.5 14-10V22" />
            <path d="M54 18v16" />
            <circle cx="54" cy="36" r="2.5" fill="currentColor" />
            <path d="M25 53h14" />
          </svg>
          <span className="mt-1 text-[10px] font-semibold tracking-wider uppercase text-slate-700">
            SLAS · VIII
          </span>
        </div>
      )}
    </div>
  );
}
