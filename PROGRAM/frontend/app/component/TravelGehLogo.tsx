import { useId } from 'react';

interface TravelGehLogoProps {
  /** 'default' untuk background terang, 'light' untuk background gelap/navbar/footer, 'icon' tanpa teks */
  variant?: 'default' | 'light' | 'icon';
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

const SIZE_MAP = {
  sm: { icon: 'h-9 w-9', text: 'text-[17px]', sub: 'text-[10px]' },
  md: { icon: 'h-11 w-11', text: 'text-xl', sub: 'text-[10px]' },
  lg: { icon: 'h-14 w-14', text: 'text-2xl', sub: 'text-[11px]' },
} as const;

export default function TravelGehLogo({
  variant = 'default',
  size = 'md',
  className = '',
}: TravelGehLogoProps) {
  const rawId = useId();
  const clipId = `travelgeh-scene-${rawId.replace(/[^a-zA-Z0-9_-]/g, '')}`;
  const styles = SIZE_MAP[size];

  return (
    <span className={`inline-flex items-center gap-2.5 select-none ${className}`}>
      <svg
        viewBox="20 22 200 200"
        className={`${styles.icon} shrink-0`}
        role="img"
        aria-label="Logo TravelGeh"
      >
        <defs>
          <clipPath id={clipId}>
            <path d="M 82.1 115 A 38.5 38.5 0 0 1 157.9 115 Q 141 112.5 120 111 Q 99 112.5 82.1 115 Z" />
          </clipPath>
        </defs>

        {/* Backdrop putih bulat agar lingkar biru dongker tetap tegas di navbar/footer gelap */}
        <circle cx="120" cy="122" r="98" fill="#FFFFFF" />

        {/* Lingkar Luar (Setir / Ban Biru Dongker) */}
        <circle
          cx="120"
          cy="122"
          r="65.5"
          fill="#FFFFFF"
          stroke="#132746"
          strokeWidth="17"
        />

        {/* Cincin Tipis Biru Dongker & Aksen Krem */}
        <circle
          cx="120"
          cy="122"
          r="49"
          fill="none"
          stroke="#132746"
          strokeWidth="3.2"
        />
        <circle cx="120" cy="122" r="45.8" fill="#FAF6EA" />
        <circle cx="120" cy="122" r="43.5" fill="#132746" />

        {/* Bingkai Krem Ilustrasi Atas */}
        <path
          d="M 82.1 115 A 38.5 38.5 0 0 1 157.9 115 Q 141 112.5 120 111 Q 99 112.5 82.1 115 Z"
          fill="#FAF6EA"
          stroke="#FAF6EA"
          strokeWidth="3.5"
          strokeLinejoin="round"
        />

        {/* Ilustrasi Pemandangan Jalan di Bagian Atas Setir */}
        <g clipPath={`url(#${clipId})`}>
          {/* Langit */}
          <rect x="78" y="80" width="84" height="40" fill="#1CC7F0" />
          {/* Matahari */}
          <circle cx="128" cy="100.5" r="8.5" fill="#FAF6EA" />
          {/* Bukit Kiri & Kanan */}
          <path
            d="M 78 103 L 86 98 Q 95 92 103 95.5 Q 112 100 124 102.5 L 124 118 L 78 118 Z"
            fill="#0080C6"
          />
          <path
            d="M 118 102.5 Q 134 99 149 95.5 L 162 99 L 162 118 L 118 118 Z"
            fill="#0076BD"
          />
          {/* Jalan Berliku */}
          <path
            d="M 81 116 C 93 105.5, 113 99.5, 151 98.5 L 151 99.5 C 129 101.5, 113 107.5, 107 116 Z"
            fill="#FAF6EA"
          />
          {/* Marka Jalan Putus-Putus */}
          <path d="M 97 113 L 103 109.5" stroke="#0080C6" strokeWidth="2.3" strokeLinecap="round" />
          <path d="M 108.5 107 L 114.5 104.5" stroke="#0080C6" strokeWidth="1.9" strokeLinecap="round" />
          <path d="M 120.5 102.7 L 125.5 101.2" stroke="#0080C6" strokeWidth="1.4" strokeLinecap="round" />
          <path d="M 131 100.3 L 135 99.6" stroke="#0080C6" strokeWidth="1" strokeLinecap="round" />
        </g>

        {/* Emblem Klakson di Tengah Palang Setir */}
        <path
          d="M 110.5 117.5 Q 120 116.5 129.5 117.5 L 127 123.5 Q 120 124.5 113 123.5 Z"
          fill="#0080C6"
          stroke="#FAF6EA"
          strokeWidth="1.8"
          strokeLinejoin="round"
        />

        {/* Potongan Bawah Kiri & Kanan Setir */}
        <path
          d="M 83.9 130 L 106 130 Q 112.5 130 112.5 137 Q 112.5 147 109 157 A 37 37 0 0 1 83.9 130 Z"
          fill="#1CC7F0"
          stroke="#FAF6EA"
          strokeWidth="2.2"
          strokeLinejoin="round"
        />
        <path
          d="M 156.1 130 L 134 130 Q 127.5 130 127.5 137 Q 127.5 147 131 157 A 37 37 0 0 0 156.1 130 Z"
          fill="#1CC7F0"
          stroke="#FAF6EA"
          strokeWidth="2.2"
          strokeLinejoin="round"
        />

        {/* Tangan Kiri Oranye */}
        <g transform="translate(51, 107) rotate(-24)">
          <path
            d="M 9 -11 C 16 -14.5, 24.5 -11.5, 23.5 -5.5 C 22.5 0, 14 2, 8 -1 Z"
            fill="#D96200"
            stroke="#FFFFFF"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
          <path
            d="M -18 -9 C -18 -16, -11 -20, -2 -18 L 10 -15 C 14 -14, 15 -9, 13 -6 C 17 -4, 17 1, 14 4 C 17 7, 16 12, 12 14 C 13 18, 8 21, 3 20 L -11 17 C -18 15, -20 8, -19 1 Z"
            fill="#FF8C00"
            stroke="#FFFFFF"
            strokeWidth="1.7"
            strokeLinejoin="round"
          />
          <path d="M 13 -6 Q 3 -8 -5 -5" fill="none" stroke="#FFFFFF" strokeWidth="1.9" strokeLinecap="round" />
          <path d="M 14 4 Q 3 2 -6 5" fill="none" stroke="#FFFFFF" strokeWidth="1.9" strokeLinecap="round" />
          <path d="M 12 14 Q 2 11 -6 14" fill="none" stroke="#FFFFFF" strokeWidth="1.9" strokeLinecap="round" />
        </g>

        {/* Tangan Kanan Oranye */}
        <g transform="translate(169, 69) rotate(-16) scale(-1, 1)">
          <path
            d="M 9 -11 C 16 -14.5, 24.5 -11.5, 23.5 -5.5 C 22.5 0, 14 2, 8 -1 Z"
            fill="#D96200"
            stroke="#FFFFFF"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
          <path
            d="M -18 -9 C -18 -16, -11 -20, -2 -18 L 10 -15 C 14 -14, 15 -9, 13 -6 C 17 -4, 17 1, 14 4 C 17 7, 16 12, 12 14 C 13 18, 8 21, 3 20 L -11 17 C -18 15, -20 8, -19 1 Z"
            fill="#FF8C00"
            stroke="#FFFFFF"
            strokeWidth="1.7"
            strokeLinejoin="round"
          />
          <path d="M 13 -6 Q 3 -8 -5 -5" fill="none" stroke="#FFFFFF" strokeWidth="1.9" strokeLinecap="round" />
          <path d="M 14 4 Q 3 2 -6 5" fill="none" stroke="#FFFFFF" strokeWidth="1.9" strokeLinecap="round" />
          <path d="M 12 14 Q 2 11 -6 14" fill="none" stroke="#FFFFFF" strokeWidth="1.9" strokeLinecap="round" />
        </g>
      </svg>

      {variant !== 'icon' && (
        <span className="flex flex-col leading-none">
          <span
            className={`${styles.text} font-extrabold tracking-tight ${
              variant === 'light' ? 'text-white' : 'text-[#132746]'
            }`}
          >
            Travel
            <span className={variant === 'light' ? 'text-[#FF951A]' : 'text-[#F07D00]'}>
              Geh
            </span>
          </span>
          <span
            className={`${styles.sub} mt-0.5 font-semibold uppercase tracking-[0.14em] ${
              variant === 'light' ? 'text-sky-100/80' : 'text-slate-500'
            }`}
          >
            Bus &amp; Rental
          </span>
        </span>
      )}
    </span>
  );
}