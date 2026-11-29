import React from "react";
import Link from "next/link";
import { Flame } from "lucide-react";


const trackerSteps = ["Seared", "Boxed", "On the road", "At your door"];

function Scooter() {
  return (
    <svg viewBox="0 0 130 80" className="w-full h-full overflow-visible" fill="none">
      {/* Delivery box on the back */}
      <g>
        <rect x="2" y="12" width="34" height="30" rx="4" fill="#F59E0B" />
        <rect x="2" y="12" width="34" height="6" rx="3" fill="#B45309" />
        {/* tiny burger on the box */}
        <path d="M10 33a8 7 0 0 1 16 0z" fill="#1c1208" />
        <rect x="9" y="34.5" width="18" height="2" rx="1" fill="#1c1208" />
        <path d="M10 38.5h16a3 3 0 0 1-3 2.5H13a3 3 0 0 1-3-2.5z" fill="#1c1208" />
      </g>

      {/* Steam / heat rising from the box */}
      <g className="obs-steam" stroke="#FBBF24" strokeWidth="1.6" strokeLinecap="round">
        <path d="M10 8c-2-2 2-4 0-6" />
        <path d="M19 8c-2-2 2-4 0-6" style={{ animationDelay: "0.4s" }} />
        <path d="M28 8c-2-2 2-4 0-6" style={{ animationDelay: "0.8s" }} />
      </g>

      {/* Scooter body */}
      <g stroke="#F4F5F7" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
        <path d="M30 56h46l10-28" />
        <path d="M86 28l8-6h8" />
        <path d="M30 56c0-8 4-12 10-14" />
      </g>
      <rect x="38" y="40" width="26" height="5" rx="2.5" fill="#F4F5F7" />

      {/* Rider */}
      <g stroke="#FBBF24" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M52 40l8-16" />
        <path d="M60 25l30-3" />
        <path d="M54 42l22 4 6 10" />
      </g>
      <circle cx="64" cy="14" r="8" fill="#FBBF24" />
      <path d="M64 14h8a8 8 0 0 0-8-8z" fill="#070709" opacity="0.55" />

      {/* Wheels */}
      {[28, 100].map((cx) => (
        <g key={cx}>
          <circle cx={cx} cy="64" r="11" fill="#070709" stroke="#F4F5F7" strokeWidth="3" />
          <g className="obs-spin" style={{ transformOrigin: `${cx}px 64px` }}>
            <path
              d={`M${cx - 8} 64h16M${cx} 56v16`}
              stroke="#F59E0B"
              strokeWidth="2"
              strokeLinecap="round"
            />
          </g>
        </g>
      ))}

      {/* Headlight */}
      <circle cx="104" cy="22" r="2.5" fill="#FDE68A" />
    </svg>
  );
}

function DeliveryRun() {
  return (
    <div
      className="relative h-28 sm:h-32 overflow-hidden border-b border-white/5"
      role="img"
      aria-label="A delivery scooter carrying a burger box to a customer's door"
    >
      {/* Skyline silhouette */}
      <svg
        className="absolute bottom-6 left-0 w-full h-16 text-white/4"
        viewBox="0 0 800 64"
        preserveAspectRatio="none"
        fill="currentColor"
        aria-hidden="true"
      >
        <path d="M0 64V40h40V22h30v18h30V30h40v34h30V14h36v50h34V36h40v28h30V26h44v38h36V44h40V18h32v46h40V34h36v30h30V24h40v40h40V38h30v26z" />
      </svg>

      {/* Road */}
      <div className="absolute bottom-0 inset-x-0 h-6 bg-white/4" />
      <div className="obs-road absolute bottom-2.5 inset-x-0 h-0.5" />

      {/* Doorstep: small house + "delivered" tag */}
      <div className="absolute right-4 sm:right-10 bottom-6 flex flex-col items-center">
        <span className="obs-delivered mb-1 rounded-full bg-amber-400 text-[#070709] text-[10px] font-mono font-semibold px-2.5 py-0.5 whitespace-nowrap">
          Delivered hot
        </span>
        <svg viewBox="0 0 48 40" className="w-12 h-10 text-neutral-500" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" aria-hidden="true">
          <path d="M4 20L24 4l20 16" />
          <path d="M8 18v20h32V18" />
          <rect x="20" y="24" width="8" height="14" fill="currentColor" fillOpacity="0.25" />
        </svg>
      </div>

      {/* The scooter */}
      <div className="obs-ride absolute bottom-3.5 left-0 w-24 sm:w-28 aspect-130/80">
        <div className="obs-bob w-full h-full">
          <Scooter />
        </div>
        {/* Speed lines trailing behind */}
        <div className="obs-speed absolute -left-8 top-[52%] space-y-1.5" aria-hidden="true">
          <span className="block h-0.5 w-8 rounded bg-amber-400/60" />
          <span className="block h-0.5 w-5 ml-3 rounded bg-amber-400/40" />
          <span className="block h-0.5 w-7 ml-1 rounded bg-amber-400/30" />
        </div>
      </div>
    </div>
  );
}

function OrderTracker() {
  return (
    <ol
      className="flex items-center justify-between gap-2 max-w-xl text-[11px] font-mono"
      aria-label="Delivery stages: seared, boxed, on the road, at your door"
    >
      {trackerSteps.map((step, i) => (
        <li key={step} className="flex items-center gap-2 flex-1 last:flex-none">
          <span
            className="obs-step flex items-center gap-2 text-neutral-500 whitespace-nowrap"
            style={{ animationDelay: `${i * 2.25}s` }}
          >
            <span className="obs-dot w-2 h-2 rounded-full bg-current" style={{ animationDelay: `${i * 2.25}s` }} />
            {step}
          </span>
          {i < trackerSteps.length - 1 && <span className="h-px flex-1 bg-white/10" aria-hidden="true" />}
        </li>
      ))}
    </ol>
  );
}

export default function Footer() {
  const navLinks = [
    { label: "Home", href: "#home" },
    { label: "About", href: "#about" },
    { label: "Craft", href: "#craft" },
    { label: "Specials", href: "#specials" },
    { label: "Shop", href: "#shop" },
    { label: "Menu", href: "#menu" },
  ];

  return (
    <footer className="bg-[#070709] border-t border-white/10 text-fog-white">
      <style>{`
        /* Scooter crosses the road, then loops */
        @keyframes obs-ride {
          0%   { transform: translateX(-140%); }
          80%  { transform: translateX(calc(100vw - 9.5rem)); opacity: 1; }
          92%  { transform: translateX(calc(100vw - 9.5rem)); opacity: 0; }
          93%  { transform: translateX(-140%); opacity: 0; }
          100% { transform: translateX(-140%); opacity: 1; }
        }
        @keyframes obs-bob {
          0%, 100% { transform: translateY(0) rotate(0deg); }
          50%      { transform: translateY(-2px) rotate(-1deg); }
        }
        @keyframes obs-spin { to { transform: rotate(360deg); } }
        @keyframes obs-road { to { background-position: -64px 0; } }
        @keyframes obs-steam {
          0%   { opacity: 0; transform: translateY(4px); }
          40%  { opacity: 0.9; }
          100% { opacity: 0; transform: translateY(-8px); }
        }
        @keyframes obs-speed {
          0%, 100% { opacity: 0.2; transform: translateX(6px); }
          50%      { opacity: 1;   transform: translateX(0); }
        }
        /* "Delivered hot" tag pops as the scooter arrives */
        @keyframes obs-delivered {
          0%, 78%  { opacity: 0; transform: translateY(6px) scale(0.8); }
          84%      { opacity: 1; transform: translateY(0) scale(1.08); }
          88%, 94% { opacity: 1; transform: translateY(0) scale(1); }
          100%     { opacity: 0; transform: translateY(0) scale(1); }
        }
        /* Tracker lights each stage in turn (4 stages x 2.25s = 9s loop) */
        @keyframes obs-step {
          0%, 24%  { color: #fbbf24; }
          25%, 100% { color: #737373; }
        }
        @keyframes obs-dot {
          0%, 24%  { box-shadow: 0 0 0 0 rgba(251,191,36,0.6); }
          12%      { box-shadow: 0 0 0 6px rgba(251,191,36,0); }
          25%, 100% { box-shadow: none; }
        }

        .obs-ride      { animation: obs-ride 9s linear infinite; }
        .obs-bob       { animation: obs-bob 0.5s ease-in-out infinite; }
        .obs-spin      { animation: obs-spin 0.5s linear infinite; }
        .obs-steam path{ animation: obs-steam 1.6s ease-out infinite; }
        .obs-speed     { animation: obs-speed 0.5s ease-in-out infinite; }
        .obs-delivered { animation: obs-delivered 9s ease-out infinite; opacity: 0; }
        .obs-step      { animation: obs-step 9s linear infinite; }
        .obs-dot       { animation: obs-dot 9s linear infinite; }
        .obs-road {
          background-image: repeating-linear-gradient(90deg, rgba(255,255,255,0.35) 0 32px, transparent 32px 64px);
          animation: obs-road 0.6s linear infinite;
        }

        @media (prefers-reduced-motion: reduce) {
          .obs-ride, .obs-bob, .obs-spin, .obs-steam path, .obs-speed,
          .obs-road, .obs-step, .obs-dot { animation: none; }
          .obs-ride { transform: translateX(calc(100vw - 9.5rem)); }
          .obs-delivered { animation: none; opacity: 1; }
        }
      `}</style>

      {/* Animated delivery run */}
      <DeliveryRun />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-12">
        {/* Live-style order tracker */}
        <div className="pb-10 mb-12 border-b border-white/5 space-y-3">
          <p className="text-sm text-neutral-300">
            Hot from the hearth to your door, usually in 30 minutes.
          </p>
          <OrderTracker />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 pb-16 border-b border-white/5">
          {/* Left Column: Brand Emblem & Wordmark */}
          <div className="lg:col-span-5 space-y-5">
            <Link href="#home" className="flex items-center space-x-3.5 group">
              <div className="w-10 h-10 rounded-xl bg-linear-to-br from-white/10 to-white/2 border border-white/15 p-2 flex items-center justify-center group-hover:border-amber-500/40 transition-colors">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="w-6 h-6 text-amber-400"
                >
                  <path d="M4 10a8 8 0 0 1 16 0H4z" />
                  <circle cx="9" cy="7" r="0.75" fill="currentColor" stroke="none" />
                  <circle cx="12" cy="5.5" r="0.75" fill="currentColor" stroke="none" />
                  <circle cx="15" cy="7" r="0.75" fill="currentColor" stroke="none" />
                  <path d="M3 13.5c1.5-1 3 1 4.5 0s3-1 4.5 0 3-1 4.5 0 3-1 4.5 0" stroke="currentColor" />
                  <rect x="3" y="15" width="18" height="2.5" rx="1.25" fill="currentColor" fillOpacity="0.25" />
                  <path d="M4 19.5h16a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2z" />
                </svg>
              </div>

              <div className="flex flex-col">
                <span className="text-lg font-bold tracking-[0.2em] font-display text-white uppercase">
                  OBSIDIAN
                </span>
                <span className="text-[10px] tracking-[0.35em] text-neutral-400 uppercase font-sans">
                  BURGER CO. &bull; FLAME &amp; DUNK
                </span>
              </div>
            </Link>

            <p className="text-xs text-neutral-400 font-light leading-relaxed max-w-sm">
              Artisanal open-hearth sears, 100% scratch reductions, and our signature
              theatrical cheese dunk. Engineered for lovers of primal fire and
              unapologetic richness.
            </p>

            <div className="flex items-center space-x-2 text-xs text-amber-400 font-mono">
              <Flame className="w-3.5 h-3.5" />
              <span>Hardwood Charcoal &bull; 850°F Hearth</span>
            </div>
          </div>

          {/* Center Column: Navigation Links */}
          <div className="lg:col-span-3 space-y-4">
            <h4 className="text-xs uppercase font-mono tracking-widest text-neutral-300 font-semibold">
              Navigation
            </h4>
            <ul className="space-y-2.5">
              {navLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-xs text-neutral-400 hover:text-amber-400 transition-colors uppercase tracking-wider font-medium"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Right Column: Opening Hours & Direct Line */}
          <div className="lg:col-span-4 space-y-4">
            <h4 className="text-xs uppercase font-mono tracking-widest text-neutral-300 font-semibold">
              Flagship Kitchen
            </h4>
            <div className="space-y-2 text-xs text-neutral-400">
              <p className="text-white font-medium">442 Obsidian Way, Hearth Alley</p>
              <p>Mon – Thu: 11:30 AM – 10:30 PM</p>
              <p>Fri – Sat: 11:30 AM – Midnight</p>
              <p>Sunday: 12:00 PM – 10:00 PM</p>
              <p className="pt-2 text-amber-400 font-mono">slip@obsidianburger.com</p>
            </div>

            {/* Social Links */}
            <div className="pt-2 flex items-center space-x-4 text-xs font-mono text-neutral-400">
              <a href="#home" className="hover:text-amber-400 transition-colors" aria-label="Instagram">
                Instagram
              </a>
              <span className="text-neutral-700">&bull;</span>
              <a href="#home" className="hover:text-amber-400 transition-colors" aria-label="Twitter / X">
                X / Twitter
              </a>
              <span className="text-neutral-700">&bull;</span>
              <a href="#home" className="hover:text-amber-400 transition-colors" aria-label="TikTok">
                TikTok
              </a>
            </div>
          </div>
        </div>

        {/* Clean Minimal Copyright Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-[11px] text-neutral-500 font-mono gap-4">
          <p>&copy; {new Date().getFullYear()} OBSIDIAN BURGER CO. ALL RIGHTS RESERVED.</p>
          <div className="flex space-x-6">
            <a href="#home" className="hover:text-neutral-400 transition-colors">
              Privacy Policy
            </a>
            <a href="#home" className="hover:text-neutral-400 transition-colors">
              Terms of Sear
            </a>
            <a href="#home" className="hover:text-neutral-400 transition-colors">
              Kitchen Direct
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}


// import React from "react";
// import Link from "next/link";
// import { Flame } from "lucide-react";

// export default function Footer() {
//   const navLinks = [
//     { label: "Home", href: "#home" },
//     { label: "About", href: "#about" },
//     { label: "Craft", href: "#craft" },
//     { label: "Specials", href: "#specials" },
//     { label: "Shop", href: "#shop" },
//     { label: "Menu", href: "#menu" },
//   ];

//   return (
//     <footer className="bg-[#070709] border-t border-white/10 text-[#F4F5F7] pt-16 pb-12">
//       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//         <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 pb-16 border-b border-white/5">
//           {/* Left Column: Brand Emblem & Wordmark */}
//           <div className="lg:col-span-5 space-y-5">
//             <Link href="#home" className="flex items-center space-x-3.5 group">
//               <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-white/10 to-white/[0.02] border border-white/15 p-2 flex items-center justify-center group-hover:border-amber-500/40 transition-colors">
//                 <svg
//                   viewBox="0 0 24 24"
//                   fill="none"
//                   stroke="currentColor"
//                   strokeWidth="1.8"
//                   strokeLinecap="round"
//                   strokeLinejoin="round"
//                   className="w-6 h-6 text-amber-400"
//                 >
//                   <path d="M4 10a8 8 0 0 1 16 0H4z" />
//                   <circle cx="9" cy="7" r="0.75" fill="currentColor" stroke="none" />
//                   <circle cx="12" cy="5.5" r="0.75" fill="currentColor" stroke="none" />
//                   <circle cx="15" cy="7" r="0.75" fill="currentColor" stroke="none" />
//                   <path d="M3 13.5c1.5-1 3 1 4.5 0s3-1 4.5 0 3-1 4.5 0 3-1 4.5 0" stroke="currentColor" />
//                   <rect x="3" y="15" width="18" height="2.5" rx="1.25" fill="currentColor" fillOpacity="0.25" />
//                   <path d="M4 19.5h16a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2z" />
//                 </svg>
//               </div>

//               <div className="flex flex-col">
//                 <span className="text-lg font-bold tracking-[0.2em] font-display text-white uppercase">
//                   OBSIDIAN
//                 </span>
//                 <span className="text-[10px] tracking-[0.35em] text-neutral-400 uppercase font-sans">
//                   BURGER CO. &bull; FLAME &amp; DUNK
//                 </span>
//               </div>
//             </Link>

//             <p className="text-xs text-neutral-400 font-light leading-relaxed max-w-sm">
//               Artisanal open-hearth sears, 100% scratch reductions, and our signature
//               theatrical cheese dunk. Engineered for lovers of primal fire and
//               unapologetic richness.
//             </p>

//             <div className="flex items-center space-x-2 text-xs text-amber-400 font-mono">
//               <Flame className="w-3.5 h-3.5" />
//               <span>Hardwood Charcoal &bull; 850°F Hearth</span>
//             </div>
//           </div>

//           {/* Center Column: Navigation Links */}
//           <div className="lg:col-span-3 space-y-4">
//             <h4 className="text-xs uppercase font-mono tracking-widest text-neutral-300 font-semibold">
//               Navigation
//             </h4>
//             <ul className="space-y-2.5">
//               {navLinks.map((link) => (
//                 <li key={link.label}>
//                   <Link
//                     href={link.href}
//                     className="text-xs text-neutral-400 hover:text-amber-400 transition-colors uppercase tracking-wider font-medium"
//                   >
//                     {link.label}
//                   </Link>
//                 </li>
//               ))}
//             </ul>
//           </div>

//           {/* Right Column: Opening Hours & Direct Line */}
//           <div className="lg:col-span-4 space-y-4">
//             <h4 className="text-xs uppercase font-mono tracking-widest text-neutral-300 font-semibold">
//               Flagship Kitchen
//             </h4>
//             <div className="space-y-2 text-xs text-neutral-400">
//               <p className="text-white font-medium">442 Obsidian Way, Hearth Alley</p>
//               <p>Mon – Thu: 11:30 AM – 10:30 PM</p>
//               <p>Fri – Sat: 11:30 AM – Midnight</p>
//               <p>Sunday: 12:00 PM – 10:00 PM</p>
//               <p className="pt-2 text-amber-400 font-mono">slip@obsidianburger.com</p>
//             </div>

//             {/* Social Links */}
//             <div className="pt-2 flex items-center space-x-4 text-xs font-mono text-neutral-400">
//               <a
//                 href="#home"
//                 className="hover:text-amber-400 transition-colors"
//                 aria-label="Instagram"
//               >
//                 Instagram
//               </a>
//               <span className="text-neutral-700">&bull;</span>
//               <a
//                 href="#home"
//                 className="hover:text-amber-400 transition-colors"
//                 aria-label="Twitter / X"
//               >
//                 X / Twitter
//               </a>
//               <span className="text-neutral-700">&bull;</span>
//               <a
//                 href="#home"
//                 className="hover:text-amber-400 transition-colors"
//                 aria-label="TikTok"
//               >
//                 TikTok
//               </a>
//             </div>
//           </div>
//         </div>

//         {/* Clean Minimal Copyright Bar */}
//         <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-[11px] text-neutral-500 font-mono gap-4">
//           <p>
//             &copy; {new Date().getFullYear()} OBSIDIAN BURGER CO. ALL RIGHTS RESERVED.
//           </p>
//           <div className="flex space-x-6">
//             <a href="#home" className="hover:text-neutral-400 transition-colors">
//               Privacy Policy
//             </a>
//             <a href="#home" className="hover:text-neutral-400 transition-colors">
//               Terms of Sear
//             </a>
//             <a href="#home" className="hover:text-neutral-400 transition-colors">
//               Kitchen Direct
//             </a>
//           </div>
//         </div>
//       </div>
//     </footer>
//   );
// }
