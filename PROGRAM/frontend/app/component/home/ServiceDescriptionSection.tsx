"use client";

export default function ServiceDescriptionSection() {
  return (
    <section className="w-full border-t border-slate-100 bg-white py-14 sm:py-20">
      <div className="mx-auto max-w-6xl space-y-16 px-4 sm:px-6 lg:space-y-24">
        {/* Baris 1: Ilustrasi Kiri & Deskripsi Kanan */}
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Kolom Ilustrasi Kiri */}
          <div className="flex justify-center lg:col-span-5">
            <svg
              viewBox="0 0 360 320"
              className="h-auto w-full max-w-[320px] sm:max-w-[350px]"
              aria-label="Ilustrasi Kemudahan Pemesanan LampungTrans"
            >
              {/* Latar Belakang Awan / Oval Lembut */}
              <rect
                x="28"
                y="34"
                width="304"
                height="252"
                rx="48"
                fill="#EBF5FF"
              />
              <circle cx="84" cy="84" r="36" fill="#D6EBFF" />
              <circle cx="282" cy="236" r="42" fill="#D6EBFF" />

              {/* Pohon Kelapa / Nuansa Wisata Lampung di Kanan Belakang */}
              <path
                d="M256 218 C258 175, 266 142, 276 112"
                stroke="#8D6E63"
                strokeWidth="9"
                strokeLinecap="round"
                fill="none"
              />
              <path
                d="M276 112 C250 96, 226 104, 214 118 C236 114, 256 114, 276 112 Z"
                fill="#4CAF50"
              />
              <path
                d="M276 112 C298 92, 322 98, 334 114 C314 112, 294 112, 276 112 Z"
                fill="#66BB6A"
              />
              <path
                d="M276 112 C258 82, 274 64, 292 62 C286 78, 280 94, 276 112 Z"
                fill="#43A047"
              />
              <path
                d="M276 112 C296 122, 314 138, 316 154 C302 140, 288 126, 276 112 Z"
                fill="#388E3C"
              />

              {/* E-Ticket Melayang */}
              <g transform="translate(154, 48) rotate(-8)">
                <rect
                  x="0"
                  y="0"
                  width="54"
                  height="72"
                  rx="10"
                  fill="#FFFFFF"
                  stroke="#CBD5E1"
                  strokeWidth="2"
                />
                <rect
                  x="8"
                  y="10"
                  width="38"
                  height="8"
                  rx="4"
                  fill="#0064D2"
                />
                <rect
                  x="8"
                  y="24"
                  width="26"
                  height="5"
                  rx="2.5"
                  fill="#94A3B8"
                />
                <rect
                  x="8"
                  y="34"
                  width="34"
                  height="5"
                  rx="2.5"
                  fill="#CBD5E1"
                />
                <rect
                  x="8"
                  y="48"
                  width="38"
                  height="14"
                  rx="4"
                  fill="#EBF4FF"
                />
              </g>

              {/* Sosok Traveler Memegang HP */}
              <g transform="translate(52, 66)">
                {/* Rambut & Topi Pantai */}
                <ellipse cx="64" cy="34" rx="34" ry="12" fill="#FDBA74" />
                <path d="M44 34 C44 16, 84 16, 84 34 Z" fill="#FB923C" />
                {/* Wajah */}
                <circle cx="64" cy="46" r="17" fill="#FFEDD5" />
                <circle cx="59" cy="44" r="2" fill="#1E293B" />
                <circle cx="69" cy="44" r="2" fill="#1E293B" />
                <path
                  d="M60 51 Q64 55 68 51"
                  stroke="#EA580C"
                  strokeWidth="2"
                  strokeLinecap="round"
                  fill="none"
                />
                {/* Baju Coral */}
                <path
                  d="M32 136 L40 74 C42 66, 86 66, 88 74 L96 136 Z"
                  fill="#FDA4AF"
                />
                {/* Smartphone */}
                <rect
                  x="44"
                  y="84"
                  width="20"
                  height="32"
                  rx="4"
                  fill="#1E293B"
                />
                <rect
                  x="47"
                  y="88"
                  width="14"
                  height="22"
                  rx="2"
                  fill="#38BDF8"
                />
              </g>

              {/* Koper Biru di Depan */}
              <rect
                x="148"
                y="196"
                width="112"
                height="82"
                rx="16"
                fill="#0064D2"
              />
              <rect x="166" y="196" width="10" height="82" fill="#004BA0" />
              <rect x="232" y="196" width="10" height="82" fill="#004BA0" />

              {/* Maskot Kuning Ceria Berkacamata Hitam */}
              <g transform="translate(152, 114)">
                <circle
                  cx="52"
                  cy="52"
                  r="46"
                  fill="#FB923C"
                  stroke="#FFFFFF"
                  strokeWidth="4"
                />
                {/* Kacamata Hitam di Dahi */}
                <rect
                  x="20"
                  y="14"
                  width="28"
                  height="16"
                  rx="6"
                  fill="#1E293B"
                />
                <rect
                  x="56"
                  y="14"
                  width="28"
                  height="16"
                  rx="6"
                  fill="#1E293B"
                />
                <rect x="46" y="19" width="12" height="4" fill="#1E293B" />
                {/* Mata Tersenyum */}
                <path
                  d="M30 48 Q37 41 44 48"
                  stroke="#1E293B"
                  strokeWidth="3.5"
                  strokeLinecap="round"
                  fill="none"
                />
                <path
                  d="M60 48 Q67 41 74 48"
                  stroke="#1E293B"
                  strokeWidth="3.5"
                  strokeLinecap="round"
                  fill="none"
                />
                {/* Mulut Tertawa */}
                <path d="M36 62 Q52 80 68 62 Z" fill="#EA580C" />
              </g>

              {/* Bintang / Kilau Dekoratif */}
              <path
                d="M56 120 L60 128 L68 132 L60 136 L56 144 L52 136 L44 132 L52 128 Z"
                fill="#FACC15"
              />
              <path
                d="M304 156 L307 162 L313 165 L307 168 L304 174 L301 168 L295 165 L301 162 Z"
                fill="#38BDF8"
              />
            </svg>
          </div>

          {/* Kolom Teks Kanan */}
          <div className="lg:col-span-7">
            <h2 className="text-xl font-extrabold text-slate-900 sm:text-2xl">
              Pesan Tiket Bus & Sewa Mobil Jadi Gampang
            </h2>

            <div className="mt-6 space-y-5">
              <div>
                <h3 className="text-sm font-extrabold text-slate-800 sm:text-base">
                  Mudahnya Pesan Tiket Bus dan Rental Mobil.
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-slate-600 sm:text-sm">
                  Pesan tiket bus antar-kota maupun sewa mobil di Lampung dengan
                  mudah dan cepat. Tidak perlu risau antre di loket terminal,
                  hanya dengan satu sentuhan jari, kursi bus dan unit mobil yang
                  kamu butuhkan bisa didapatkan dengan mudah.
                </p>
              </div>

              <div>
                <h3 className="text-sm font-extrabold text-slate-800 sm:text-base">
                  Banyak Pilihan Armada Terbaik.
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-slate-600 sm:text-sm">
                  Tersedia beragam pilihan PO bus terpercaya rute Lampung –
                  Sumatera – Jawa serta armada rental mobil terawat mulai dari
                  city car hingga MPV keluarga, baik paket lepas kunci maupun
                  dengan sopir berpengalaman.
                </p>
              </div>

              <div>
                <h3 className="text-sm font-extrabold text-slate-800 sm:text-base">
                  Banyak Pilihan Cara Pembayaran.
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-slate-600 sm:text-sm">
                  Saat transaksi di LampungTrans, kamu bisa memilih cara
                  pembayaran sesuai keinginan. Ada pilihan pembayaran via QRIS,
                  Virtual Account (VA), transfer bank. Prosesnya mudah dan simpel!
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Baris 2: Deskripsi Kiri & Ilustrasi Kanan */}
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Kolom Teks Kiri */}
          <div className="order-2 lg:order-1 lg:col-span-7">
            <h2 className="text-xl font-extrabold text-slate-900 sm:text-2xl">
              Banjir Promo dan Benefit, Perjalanan Jadi Hemat!
            </h2>

            <div className="mt-6 space-y-5">
              <div>
                <h3 className="text-sm font-extrabold text-slate-800 sm:text-base">
                  Banyak Promo Spesial.
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-slate-600 sm:text-sm">
                  Banyak promo untuk tiket bus & sewa mobil pilihanmu. Dapatkan
                  diskon harga terbaik dan cashback instan agar bujet
                  perjalananmu di Lampung maupun ke luar kota semakin hemat.
                  Tidak ada alasan lagi untuk menunda perjalanan kamu.
                </p>
              </div>

              <div>
                <h3 className="text-sm font-extrabold text-slate-800 sm:text-base">
                  Jaminan Kursi & Unit Pasti.
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-slate-600 sm:text-sm">
                  Dapatkan kepastian nomor kursi bus yang langsung terkunci
                  otomatis saat pemesanan serta ketersediaan unit mobil tepat
                  waktu di titik jemput.
                </p>
              </div>

              <div>
                <h3 className="text-sm font-extrabold text-slate-800 sm:text-base">
                  24/7 Customer Care.
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-slate-600 sm:text-sm">
                  Melalui pelayanan 24/7 Customer Care, kami akan selalu ada
                  buat kamu. Dapatkan bantuan cepat untuk pemesanan, perubahan
                  jadwal, maupun informasi titik jemput langsung dari tim
                  operasional TravelGeh.
                </p>
              </div>
            </div>
          </div>

          {/* Kolom Ilustrasi Kanan */}
          <div className="order-1 flex justify-center lg:order-2 lg:col-span-5">
            <svg
              viewBox="0 0 360 320"
              className="h-auto w-full max-w-[320px] sm:max-w-[350px]"
              aria-label="Ilustrasi Promo dan Benefit LampungTrans"
            >
              {/* Latar Belakang Lembut */}
              <rect
                x="28"
                y="34"
                width="304"
                height="252"
                rx="48"
                fill="#EBF5FF"
              />
              <circle cx="272" cy="92" r="40" fill="#D6EBFF" />
              <circle cx="88" cy="232" r="38" fill="#D6EBFF" />

              {/* Voucher Merah Melayang Kiri Atas */}
              <g transform="translate(88, 52) rotate(-14)">
                <rect
                  x="0"
                  y="0"
                  width="58"
                  height="34"
                  rx="8"
                  fill="#EF4444"
                />
                <circle cx="0" cy="17" r="5" fill="#EBF5FF" />
                <circle cx="58" cy="17" r="5" fill="#EBF5FF" />
                <text
                  x="29"
                  y="21"
                  textAnchor="middle"
                  fill="#FFFFFF"
                  fontSize="11"
                  fontWeight="bold"
                >
                  PROMO
                </text>
              </g>

              {/* Voucher Merah Melayang Kanan Bawah */}
              <g transform="translate(238, 198) rotate(12)">
                <rect
                  x="0"
                  y="0"
                  width="54"
                  height="32"
                  rx="8"
                  fill="#F43F5E"
                />
                <circle cx="0" cy="16" r="5" fill="#EBF5FF" />
                <circle cx="54" cy="16" r="5" fill="#EBF5FF" />
                <text
                  x="27"
                  y="20"
                  textAnchor="middle"
                  fill="#FFFFFF"
                  fontSize="11"
                  fontWeight="bold"
                >
                  -50%
                </text>
              </g>

              {/* Sosok Traveler Melambai */}
              <g transform="translate(172, 58)">
                {/* Tangan Melambai */}
                <path
                  d="M24 84 L4 54"
                  stroke="#FFEDD5"
                  strokeWidth="12"
                  strokeLinecap="round"
                />
                {/* Topi Pantai & Rambut */}
                <ellipse cx="64" cy="34" rx="34" ry="12" fill="#FDBA74" />
                <path d="M44 34 C44 16, 84 16, 84 34 Z" fill="#FB923C" />
                {/* Wajah */}
                <circle cx="64" cy="46" r="17" fill="#FFEDD5" />
                <circle cx="59" cy="44" r="2" fill="#1E293B" />
                <circle cx="69" cy="44" r="2" fill="#1E293B" />
                <path
                  d="M60 51 Q64 55 68 51"
                  stroke="#EA580C"
                  strokeWidth="2"
                  strokeLinecap="round"
                  fill="none"
                />
                {/* Baju Coral */}
                <path
                  d="M32 142 L40 74 C42 66, 86 66, 88 74 L96 142 Z"
                  fill="#FDA4AF"
                />
                {/* Smartphone */}
                <rect
                  x="46"
                  y="86"
                  width="20"
                  height="32"
                  rx="4"
                  fill="#1E293B"
                />
                <rect
                  x="49"
                  y="90"
                  width="14"
                  height="22"
                  rx="2"
                  fill="#34D399"
                />
              </g>

              {/* Koper Biru */}
              <rect
                x="92"
                y="210"
                width="104"
                height="72"
                rx="16"
                fill="#0064D2"
              />
              <rect x="112" y="210" width="10" height="72" fill="#004BA0" />
              <rect x="166" y="210" width="10" height="72" fill="#004BA0" />

              {/* Maskot Kuning Ceria */}
              <g transform="translate(88, 130)">
                <circle
                  cx="52"
                  cy="52"
                  r="46"
                  fill="#FB923C"
                  stroke="#FFFFFF"
                  strokeWidth="4"
                />
                {/* Kacamata Hitam */}
                <rect
                  x="20"
                  y="14"
                  width="28"
                  height="16"
                  rx="6"
                  fill="#1E293B"
                />
                <rect
                  x="56"
                  y="14"
                  width="28"
                  height="16"
                  rx="6"
                  fill="#1E293B"
                />
                <rect x="46" y="19" width="12" height="4" fill="#1E293B" />
                {/* Mata Tersenyum */}
                <path
                  d="M30 48 Q37 41 44 48"
                  stroke="#1E293B"
                  strokeWidth="3.5"
                  strokeLinecap="round"
                  fill="none"
                />
                <path
                  d="M60 48 Q67 41 74 48"
                  stroke="#1E293B"
                  strokeWidth="3.5"
                  strokeLinecap="round"
                  fill="none"
                />
                {/* Mulut Tertawa */}
                <path d="M36 62 Q52 80 68 62 Z" fill="#EA580C" />
              </g>

              {/* Bintang / Kilau Dekoratif */}
              <path
                d="M74 128 L78 136 L86 140 L78 144 L74 152 L70 144 L62 140 L70 136 Z"
                fill="#FACC15"
              />
              <path
                d="M294 134 L297 140 L303 143 L297 146 L294 152 L291 146 L285 143 L291 140 Z"
                fill="#FACC15"
              />
            </svg>
          </div>
        </div>
      </div>
    </section>
  );
}
