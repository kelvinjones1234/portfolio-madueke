// "use client";

// import {
//   forwardRef,
//   useCallback,
//   useEffect,
//   useImperativeHandle,
//   useLayoutEffect,
//   useMemo,
//   useRef, 
//   useState,
// } from "react";
// import {
//   AnimatePresence,
//   LayoutGroup,
//   motion,
//   useAnimate,
//   useScroll,
//   useSpring,
//   stagger,
// } from "framer-motion";
// import type { PortfolioProject } from "@/data/portfolio";
// import { usePortfolioContent } from "@/components/PortfolioContentContext";
// import {
//   DESKTOP_SLANT_L,
//   DESKTOP_SLANT_R,
//   DESKTOP_TAB_HEIGHT,
//   LABEL_PAD,
//   MOBILE_SLANT_L,
//   MOBILE_SLANT_R,
//   MOBILE_TAB_EXTRA,
//   MOBILE_TAB_HEIGHT,
//   TAB_RADII,
//   buildTabClipPath,
//   computeFolderTransform,
//   computeTabGeometries,
//   computeTabSlopes,
//   supportsClipPathShape,
//   type FolderTransformResult,
//   type TabGeometry,
//   type TabSlopes,
// } from "@/lib/folderGeometry";

// export interface FolderCabinetHandle {
//   stepGallery: (dir: -1 | 1) => void;
//   resetScroll: (index: number) => void;
// }

// interface FolderCabinetProps {
//   viewport: { w: number; h: number } | null;
//   activeIndex: number | null;
//   prevActiveIndex: number | null;
//   hoveredIndex: number | null;
//   introStarted: boolean;
//   booted: boolean;
//   isResizing: boolean;
//   reduceMotion: boolean;
//   aboutOpen: boolean;
//   aboutTransit: boolean;
//   flashedKey: string | null;
//   heroBottom: number | null;
//   onOpenProject: (index: number) => void;
//   onCloseProject: () => void;
//   onHoverProject: (index: number | null) => void;
//   onKeyClusterClick: (
//     key: "ArrowUp" | "ArrowDown" | "ArrowLeft" | "ArrowRight",
//   ) => void;
// }

// function StatusBar({
//   left = "9:41",
//   right = "5G ▮▮▮",
//   color,
// }: {
//   left?: string;
//   right?: string;
//   color?: string;
// }) {
//   return (
//     <div
//       className="mono"
//       style={{
//         display: "flex",
//         justifyContent: "space-between",
//         fontSize: "11px",
//         color,
//       }}
//     >
//       <span>{left}</span>
//       <span>{right}</span>
//     </div>
//   );
// }

// function WalletConnectMark({
//   width,
//   height,
// }: {
//   width: number;
//   height: number;
// }) {
//   return (
//     <svg
//       width={width}
//       height={height}
//       viewBox="0 0 24 16"
//       fill="none"
//       aria-hidden="true"
//     >
//       <path
//         d="M5 5.5C8.8 1.8 15.2 1.8 19 5.5L19.6 6.1L17.4 8.3L16.8 7.7C14.1 5.1 9.9 5.1 7.2 7.7L6.6 8.3L4.4 6.1L5 5.5Z"
//         fill="#fff"
//       />
//       <path
//         d="M21 7.5L23 9.5L17.6 14.8C16.9 15.5 15.8 15.5 15.1 14.8L12 11.8L8.9 14.8C8.2 15.5 7.1 15.5 6.4 14.8L1 9.5L3 7.5L7.6 12L10.7 9C11.4 8.3 12.6 8.3 13.3 9L16.4 12L21 7.5Z"
//         fill="#fff"
//       />
//     </svg>
//   );
// }

// function ProjectSlides({ project }: { project: PortfolioProject }) {
//   if (project.slides && project.slides.length > 0) {
//     return (
//       <>
//         {project.slides.map((slide, idx) => (
//           <div
//             key={`${slide.url}-${idx}`}
//             className={`gallery-frame ${slide.layout === "portrait" ? "frame-portrait" : "frame-wide"}`}
//             style={{ "--i": idx } as React.CSSProperties}
//           >
//             <div
//               className="frame-inner"
//               style={{
//                 background: "#141519",
//                 position: "relative",
//               }}
//             >
//               {/* eslint-disable-next-line @next/next/no-img-element */}
//               <img
//                 src={slide.url}
//                 alt={slide.caption || project.name}
//                 draggable={false}
//                 style={{
//                   width: "100%",
//                   height: "100%",
//                   objectFit: "cover",
//                   display: "block",
//                 }}
//               />
//               {slide.caption && (
//                 <div
//                   className="mono"
//                   style={{
//                     position: "absolute",
//                     left: "12px",
//                     bottom: "12px",
//                     padding: "5px 10px",
//                     borderRadius: "8px",
//                     background: "rgba(18, 19, 24, 0.82)",
//                     color: "#F2F0ED",
//                     fontSize: "11px",
//                     border: "1px solid rgba(255, 255, 255, 0.08)",
//                   }}
//                 >
//                   {slide.caption}
//                 </div>
//               )}
//             </div>
//           </div>
//         ))}
//       </>
//     );
//   }

//   if (project.id === "walletconnect") {
//     return (
//       <>
//         <div
//           className="gallery-frame frame-wide"
//           style={{ "--i": 0 } as React.CSSProperties}
//         >
//           <div
//             className="frame-inner"
//             style={{
//               background: "#111315",
//               padding: "10px 12px 12px",
//               gap: "8px",
//             }}
//           >
//             <div
//               style={{
//                 display: "flex",
//                 alignItems: "center",
//                 justifyContent: "space-between",
//                 padding: "2px 6px",
//                 fontSize: "11px",
//               }}
//             >
//               <div
//                 style={{ display: "flex", alignItems: "center", gap: "22px" }}
//               >
//                 <span
//                   style={{
//                     display: "inline-flex",
//                     alignItems: "center",
//                     gap: "6px",
//                     fontSize: "13px",
//                     fontWeight: 600,
//                     color: "#fff",
//                   }}
//                 >
//                   <WalletConnectMark width={20} height={13} /> WalletConnect
//                 </span>
//                 <div
//                   style={{
//                     display: "flex",
//                     gap: "16px",
//                     color: "#A1A5B0",
//                     fontSize: "10px",
//                     letterSpacing: "0.04em",
//                   }}
//                 >
//                   <span>PRODUCTS</span>
//                   <span>PARTNERS</span>
//                   <span>EXPLORE</span>
//                 </div>
//               </div>
//               <span
//                 style={{
//                   padding: "4px 12px",
//                   borderRadius: "64px",
//                   border: "1px solid #4A4E57",
//                   color: "#E5E7EB",
//                   fontSize: "9.5px",
//                   letterSpacing: "0.04em",
//                 }}
//               >
//                 DASHBOARD
//               </span>
//             </div>

//             <div
//               style={{
//                 flex: 1,
//                 minHeight: 0,
//                 borderRadius: "16px",
//                 background: "#090A0C",
//                 position: "relative",
//                 overflow: "hidden",
//                 display: "flex",
//                 flexDirection: "column",
//                 alignItems: "center",
//                 justifyContent: "center",
//                 padding: "20px",
//                 textAlign: "center",
//               }}
//             >
//               <svg
//                 viewBox="0 0 760 440"
//                 preserveAspectRatio="xMidYMid slice"
//                 style={{
//                   position: "absolute",
//                   inset: 0,
//                   width: "100%",
//                   height: "100%",
//                   pointerEvents: "none",
//                 }}
//                 aria-hidden="true"
//               >
//                 <defs>
//                   <radialGradient id="wcCyan" cx="35%" cy="30%" r="65%">
//                     <stop offset="0%" stopColor="#67F5FF" />
//                     <stop offset="55%" stopColor="#0EA5E9" />
//                     <stop offset="100%" stopColor="#1E1B4B" />
//                   </radialGradient>
//                   <radialGradient id="wcMagenta" cx="35%" cy="30%" r="65%">
//                     <stop offset="0%" stopColor="#FF77E9" />
//                     <stop offset="55%" stopColor="#A855F7" />
//                     <stop offset="100%" stopColor="#2E1065" />
//                   </radialGradient>
//                   <radialGradient id="wcCoral" cx="35%" cy="30%" r="65%">
//                     <stop offset="0%" stopColor="#FFD0B0" />
//                     <stop offset="45%" stopColor="#FF5E3A" />
//                     <stop offset="100%" stopColor="#7F1D1D" />
//                   </radialGradient>
//                   <radialGradient id="wcGreen" cx="35%" cy="30%" r="65%">
//                     <stop offset="0%" stopColor="#86EFAC" />
//                     <stop offset="50%" stopColor="#10B981" />
//                     <stop offset="100%" stopColor="#064E3B" />
//                   </radialGradient>
//                   <linearGradient
//                     id="wcRainbow"
//                     x1="0%"
//                     y1="0%"
//                     x2="100%"
//                     y2="100%"
//                   >
//                     <stop offset="0%" stopColor="#FF3B8D" />
//                     <stop offset="35%" stopColor="#FFB800" />
//                     <stop offset="70%" stopColor="#00F0FF" />
//                     <stop offset="100%" stopColor="#7C3AED" />
//                   </linearGradient>
//                   <radialGradient id="wcMask" cx="50%" cy="52%" r="44%">
//                     <stop offset="0%" stopColor="#090A0C" stopOpacity="0.96" />
//                     <stop offset="72%" stopColor="#090A0C" stopOpacity="0.82" />
//                     <stop offset="100%" stopColor="#090A0C" stopOpacity="0" />
//                   </radialGradient>
//                 </defs>
//                 <polygon
//                   points="10,120 85,78 155,120 85,165"
//                   fill="url(#wcCoral)"
//                 />
//                 <polygon
//                   points="10,120 85,165 85,235 10,190"
//                   fill="#B91C1C"
//                   opacity="0.85"
//                 />
//                 <rect
//                   x="132"
//                   y="42"
//                   width="38"
//                   height="120"
//                   rx="19"
//                   fill="url(#wcGreen)"
//                 />
//                 <polygon points="190,14 275,14 232,85" fill="url(#wcGreen)" />
//                 <polygon points="190,156 275,156 232,85" fill="url(#wcGreen)" />
//                 <ellipse
//                   cx="295"
//                   cy="52"
//                   rx="68"
//                   ry="42"
//                   fill="url(#wcMagenta)"
//                 />
//                 <rect
//                   x="425"
//                   y="-10"
//                   width="115"
//                   height="95"
//                   rx="22"
//                   transform="rotate(-14 480 40)"
//                   fill="url(#wcRainbow)"
//                 />
//                 <polygon
//                   points="575,18 635,125 515,125"
//                   fill="url(#wcCyan)"
//                   opacity="0.88"
//                 />
//                 <circle cx="675" cy="90" r="64" fill="url(#wcMagenta)" />
//                 <circle cx="675" cy="90" r="24" fill="#090A0C" />
//                 <g transform="translate(110 230)">
//                   <circle
//                     r="54"
//                     fill="none"
//                     stroke="url(#wcMagenta)"
//                     strokeWidth="14"
//                   />
//                   <ellipse
//                     rx="54"
//                     ry="22"
//                     transform="rotate(45)"
//                     fill="none"
//                     stroke="url(#wcGreen)"
//                     strokeWidth="11"
//                   />
//                   <ellipse
//                     rx="54"
//                     ry="22"
//                     transform="rotate(-45)"
//                     fill="none"
//                     stroke="url(#wcCyan)"
//                     strokeWidth="11"
//                   />
//                 </g>
//                 <circle
//                   cx="122"
//                   cy="336"
//                   r="46"
//                   fill="url(#wcGreen)"
//                   stroke="#F97316"
//                   strokeWidth="6"
//                 />
//                 <polygon
//                   points="-10,330 78,295 112,435 -10,435"
//                   fill="url(#wcCyan)"
//                 />
//                 <circle cx="605" cy="225" r="54" fill="url(#wcCyan)" />
//                 <circle cx="712" cy="242" r="76" fill="url(#wcMagenta)" />
//                 <circle cx="430" cy="405" r="52" fill="url(#wcCoral)" />
//                 <polygon
//                   points="505,345 568,440 442,440"
//                   fill="url(#wcMagenta)"
//                 />
//                 <ellipse
//                   cx="642"
//                   cy="395"
//                   rx="76"
//                   ry="38"
//                   fill="none"
//                   stroke="url(#wcRainbow)"
//                   strokeWidth="18"
//                 />
//                 <rect width="760" height="440" fill="url(#wcMask)" />
//               </svg>

//               <div
//                 style={{
//                   position: "relative",
//                   zIndex: 2,
//                   display: "flex",
//                   flexDirection: "column",
//                   alignItems: "center",
//                   gap: "10px",
//                   maxWidth: "390px",
//                 }}
//               >
//                 <WalletConnectMark width={46} height={30} />
//                 <h3
//                   style={{
//                     fontSize: "40px",
//                     fontWeight: 600,
//                     lineHeight: 0.98,
//                     letterSpacing: "-0.04em",
//                     color: "#fff",
//                   }}
//                 >
//                   Connecting
//                   <br />
//                   web3
//                 </h3>
//                 <p
//                   style={{
//                     fontSize: "11px",
//                     lineHeight: 1.45,
//                     color: "#A1A5B0",
//                     maxWidth: "320px",
//                   }}
//                 >
//                   The communications protocol for web3, WalletConnect brings the
//                   ecosystem together by enabling wallets and apps to securely
//                   connect and interact.
//                 </p>
//                 <div
//                   style={{
//                     display: "flex",
//                     gap: "8px",
//                     marginTop: "4px",
//                     flexWrap: "wrap",
//                     justifyContent: "center",
//                   }}
//                 >
//                   <span
//                     style={{
//                       padding: "7px 14px",
//                       borderRadius: "64px",
//                       background: "#1A88F8",
//                       color: "#fff",
//                       fontSize: "10px",
//                       fontWeight: 500,
//                       letterSpacing: "0.03em",
//                     }}
//                   >
//                     LEARN MORE ›
//                   </span>
//                   <span
//                     style={{
//                       padding: "7px 14px",
//                       borderRadius: "64px",
//                       background: "#F2F2F3",
//                       color: "#0D0F10",
//                       fontSize: "10px",
//                       fontWeight: 500,
//                       letterSpacing: "0.03em",
//                     }}
//                   >
//                     EXPLORE WALLETS &amp; APPS ›
//                   </span>
//                 </div>
//               </div>
//             </div>
//           </div>
//         </div>

//         <div
//           className="gallery-frame frame-synth"
//           style={{ "--i": 1 } as React.CSSProperties}
//         >
//           <div
//             className="frame-inner"
//             style={{
//               background: "#151719",
//               padding: "22px",
//               justifyContent: "space-between",
//               gap: "8px",
//               color: "#F2F2F3",
//             }}
//           >
//             <h3
//               style={{
//                 fontSize: "24px",
//                 fontWeight: 500,
//                 lineHeight: 1.14,
//                 letterSpacing: "-0.03em",
//                 maxWidth: "310px",
//               }}
//             >
//               We make it easy for you to plug into web3.
//             </h3>
//             <svg
//               viewBox="0 0 520 320"
//               style={{ width: "100%", height: "auto", flex: 1, minHeight: 0 }}
//               xmlns="http://www.w3.org/2000/svg"
//               aria-hidden="true"
//             >
//               <defs>
//                 <linearGradient id="hwBody" x1="0" y1="0" x2="0" y2="1">
//                   <stop offset="0%" stopColor="#4A4E54" />
//                   <stop offset="100%" stopColor="#282B30" />
//                 </linearGradient>
//                 <linearGradient id="hwCable" x1="0" y1="0" x2="1" y2="0">
//                   <stop offset="0%" stopColor="#38BDF8" />
//                   <stop offset="50%" stopColor="#818CF8" />
//                   <stop offset="100%" stopColor="#22D3EE" />
//                 </linearGradient>
//                 <radialGradient id="kG" cx="35%" cy="30%" r="65%">
//                   <stop offset="0%" stopColor="#86EFAC" />
//                   <stop offset="60%" stopColor="#22C55E" />
//                   <stop offset="100%" stopColor="#14532D" />
//                 </radialGradient>
//                 <radialGradient id="kB" cx="35%" cy="30%" r="65%">
//                   <stop offset="0%" stopColor="#93C5FD" />
//                   <stop offset="60%" stopColor="#2563EB" />
//                   <stop offset="100%" stopColor="#1E3A8A" />
//                 </radialGradient>
//                 <radialGradient id="kA" cx="35%" cy="30%" r="65%">
//                   <stop offset="0%" stopColor="#FDE047" />
//                   <stop offset="60%" stopColor="#F59E0B" />
//                   <stop offset="100%" stopColor="#92400E" />
//                 </radialGradient>
//               </defs>
//               <path
//                 d="M 382 44 C 382 14, 412 10, 428 20"
//                 fill="none"
//                 stroke="url(#hwCable)"
//                 strokeWidth="5"
//                 strokeLinecap="round"
//               />
//               <path
//                 d="M 432 44 C 432 10, 480 4, 515 16"
//                 fill="none"
//                 stroke="url(#hwCable)"
//                 strokeWidth="5"
//                 strokeLinecap="round"
//               />
//               <path
//                 d="M 102 252 C 122 292, 165 305, 192 268 C 218 232, 245 200, 272 195"
//                 fill="none"
//                 stroke="url(#hwCable)"
//                 strokeWidth="6"
//                 strokeLinecap="round"
//               />
//               <rect
//                 x="16"
//                 y="42"
//                 width="198"
//                 height="232"
//                 rx="18"
//                 fill="url(#hwBody)"
//                 stroke="#5E636B"
//                 strokeWidth="1.5"
//               />
//               <rect
//                 x="30"
//                 y="56"
//                 width="170"
//                 height="122"
//                 rx="10"
//                 fill="#4B554D"
//                 stroke="#22252A"
//                 strokeWidth="3"
//               />
//               {Array.from({ length: 15 }, (_, i) => (
//                 <rect
//                   key={i}
//                   x={42 + i * 10}
//                   y="64"
//                   width="4"
//                   height="12"
//                   rx="1"
//                   fill={i < 6 ? "#FACC15" : "#4ADE80"}
//                 />
//               ))}
//               <path
//                 d="M 42 86 C 55 135, 115 158, 184 166"
//                 fill="none"
//                 stroke="#38BDF8"
//                 strokeWidth="2.5"
//                 strokeLinecap="round"
//               />
//               <polyline
//                 points="42,158 64,152 80,156 96,134 114,142 134,104 148,118 164,96 174,126 184,114"
//                 fill="none"
//                 stroke="#4ADE80"
//                 strokeWidth="2.2"
//                 strokeLinejoin="round"
//               />
//               <circle
//                 cx="56"
//                 cy="206"
//                 r="19"
//                 fill="url(#kG)"
//                 stroke="#166534"
//                 strokeWidth="1.5"
//               />
//               <circle
//                 cx="115"
//                 cy="206"
//                 r="19"
//                 fill="url(#kB)"
//                 stroke="#1E3A8A"
//                 strokeWidth="1.5"
//               />
//               <circle
//                 cx="174"
//                 cy="206"
//                 r="19"
//                 fill="url(#kA)"
//                 stroke="#78350F"
//                 strokeWidth="1.5"
//               />
//               <circle
//                 cx="52"
//                 cy="250"
//                 r="11"
//                 fill="#181A1E"
//                 stroke="#717680"
//                 strokeWidth="2"
//               />
//               <circle
//                 cx="96"
//                 cy="250"
//                 r="11"
//                 fill="#181A1E"
//                 stroke="#38BDF8"
//                 strokeWidth="2"
//               />
//               <circle cx="96" cy="250" r="5" fill="#38BDF8" />
//               <rect
//                 x="124"
//                 y="239"
//                 width="68"
//                 height="22"
//                 rx="8"
//                 fill="#5D5A82"
//                 stroke="#3A3854"
//                 strokeWidth="1.5"
//               />
//               <rect
//                 x="268"
//                 y="42"
//                 width="212"
//                 height="232"
//                 rx="18"
//                 fill="url(#hwBody)"
//                 stroke="#5E636B"
//                 strokeWidth="1.5"
//               />
//               <circle
//                 cx="302"
//                 cy="64"
//                 r="16"
//                 fill="url(#kB)"
//                 stroke="#1E3A8A"
//                 strokeWidth="1.5"
//               />
//               <circle
//                 cx="382"
//                 cy="64"
//                 r="10"
//                 fill="#181A1E"
//                 stroke="#38BDF8"
//                 strokeWidth="2"
//               />
//               <circle
//                 cx="432"
//                 cy="64"
//                 r="10"
//                 fill="#181A1E"
//                 stroke="#38BDF8"
//                 strokeWidth="2"
//               />
//               <rect
//                 x="282"
//                 y="88"
//                 width="184"
//                 height="44"
//                 rx="7"
//                 fill="#5E6A5E"
//                 stroke="#22252A"
//                 strokeWidth="2.5"
//               />
//               <rect
//                 x="418"
//                 y="93"
//                 width="40"
//                 height="10"
//                 rx="2"
//                 fill="#16A34A"
//               />
//               <text
//                 x="438"
//                 y="100.5"
//                 textAnchor="middle"
//                 fontFamily="monospace"
//                 fontSize="6.5"
//                 fill="#fff"
//               >
//                 20 GWEI
//               </text>
//               <text
//                 x="374"
//                 y="122"
//                 textAnchor="middle"
//                 fontFamily="monospace"
//                 fontSize="20"
//                 fill="#E5F2E5"
//                 letterSpacing="1"
//               >
//                 1.5439 ETH
//               </text>
//               <g
//                 transform="translate(284 144)"
//                 fill="#3A3E45"
//                 stroke="#22252A"
//                 strokeWidth="1.5"
//               >
//                 <rect width="38" height="32" rx="7" />
//                 <rect x="46" width="38" height="32" rx="7" />
//                 <rect x="92" width="38" height="32" rx="7" />
//                 <rect x="138" width="40" height="32" rx="7" fill="#635F91" />
//                 <rect y="38" width="38" height="32" rx="7" />
//                 <rect x="46" y="38" width="38" height="32" rx="7" />
//                 <rect x="92" y="38" width="38" height="32" rx="7" />
//                 <rect
//                   x="138"
//                   y="38"
//                   width="40"
//                   height="32"
//                   rx="7"
//                   fill="#635F91"
//                 />
//                 <rect y="76" width="84" height="32" rx="7" />
//                 <rect x="92" y="76" width="38" height="32" rx="7" />
//                 <rect
//                   x="138"
//                   y="76"
//                   width="40"
//                   height="32"
//                   rx="7"
//                   fill="#635F91"
//                 />
//               </g>
//               <rect
//                 x="358"
//                 y="274"
//                 width="32"
//                 height="24"
//                 rx="5"
//                 fill="url(#hwCable)"
//                 stroke="#1E3A8A"
//                 strokeWidth="1.5"
//               />
//               <path
//                 d="M 374 298 L 374 320"
//                 stroke="url(#hwCable)"
//                 strokeWidth="6"
//               />
//             </svg>
//           </div>
//         </div>

//         <div
//           className="gallery-frame frame-portrait"
//           style={{ "--i": 2 } as React.CSSProperties}
//         >
//           <div
//             className="frame-inner"
//             style={{
//               background: "#181E27",
//               padding: "20px",
//               justifyContent: "space-between",
//               color: "#F2F2F3",
//             }}
//           >
//             <div
//               style={{
//                 display: "flex",
//                 justifyContent: "space-between",
//                 fontSize: "13px",
//               }}
//             >
//               <span>Connect Wallet</span>
//               <span style={{ color: "#3396FF" }}>QR</span>
//             </div>
//             <div
//               style={{ display: "flex", flexDirection: "column", gap: "8px" }}
//             >
//               {[
//                 "MetaMask",
//                 "Rainbow",
//                 "Coinbase Wallet",
//                 "Trust Wallet",
//                 "All Wallets (500+)",
//               ].map((w) => (
//                 <div
//                   key={w}
//                   style={{
//                     padding: "12px 14px",
//                     borderRadius: "12px",
//                     background: "#11161D",
//                     fontSize: "13px",
//                     display: "flex",
//                     justifyContent: "space-between",
//                   }}
//                 >
//                   <span>{w}</span>
//                   <span style={{ color: "#858893" }}>→</span>
//                 </div>
//               ))}
//             </div>
//             <span
//               className="mono"
//               style={{
//                 fontSize: "11px",
//                 color: "#858893",
//                 textAlign: "center",
//               }}
//             >
//               Web3Modal · Web3Inbox
//             </span>
//           </div>
//         </div>
//       </>
//     );
//   }

//   if (project.id === "squid") {
//     const trendingRows = [
//       ["MetaDAO", "10,000.00 META", "$11.54", "▲ 24.5%", "#EF4444", "#16A34A"],
//       ["Virtual Protocol", "VIRTUAL", "$1.84", "▲ 8.2%", "#34D399", "#16A34A"],
//       [
//         "Hyperliquid",
//         "2,308.45 HYPE",
//         "$39.26",
//         "▲ 9.27%",
//         "#0D9488",
//         "#16A34A",
//       ],
//       ["Omnipair", "11,500 OMFG", "$6.29", "▼ 3.29%", "#1E1B4B", "#EF4444"],
//       ["Bitcoin", "BITCOIN", "$112,835", "▲ 0.99%", "#F97316", "#16A34A"],
//     ] as const;

//     return (
//       <>
//         <div
//           className="gallery-frame frame-wide"
//           style={{ "--i": 0 } as React.CSSProperties}
//         >
//           <div
//             className="frame-inner"
//             style={{
//               background: "#E59BFF",
//               padding: "16px",
//               justifyContent: "space-between",
//             }}
//           >
//             <svg
//               viewBox="0 0 800 500"
//               preserveAspectRatio="none"
//               style={{
//                 position: "absolute",
//                 inset: 0,
//                 width: "100%",
//                 height: "100%",
//                 pointerEvents: "none",
//               }}
//               aria-hidden="true"
//             >
//               <path
//                 d="M-20 80 C60 120 120 340 60 520 L-20 520 Z"
//                 fill="#D4FF00"
//                 stroke="#111"
//                 strokeWidth="2"
//               />
//               <path
//                 d="M120 -20 C160 80 140 190 240 160 C310 140 270 -20 270 -20 Z"
//                 fill="#D4FF00"
//                 stroke="#111"
//                 strokeWidth="2"
//               />
//               <path
//                 d="M520 520 C490 360 550 220 590 120 C620 40 670 60 640 180 C610 300 660 440 640 520 Z"
//                 fill="#D4FF00"
//                 stroke="#111"
//                 strokeWidth="2"
//               />
//               <circle
//                 cx="720"
//                 cy="400"
//                 r="110"
//                 fill="#D4FF00"
//                 stroke="#111"
//                 strokeWidth="2"
//               />
//               <circle
//                 cx="725"
//                 cy="400"
//                 r="40"
//                 fill="#E59BFF"
//                 stroke="#111"
//                 strokeWidth="2"
//               />
//             </svg>
//             <div
//               style={{
//                 position: "relative",
//                 zIndex: 2,
//                 display: "flex",
//                 alignItems: "center",
//                 justifyContent: "space-between",
//                 gap: "10px",
//               }}
//             >
//               <span
//                 style={{
//                   padding: "5px 12px",
//                   borderRadius: "64px",
//                   background: "#F2F2F3",
//                   color: "#0D0F10",
//                   fontSize: "12px",
//                 }}
//               >
//                 ● Squid ⌄
//               </span>
//               <span
//                 style={{
//                   padding: "5px 14px",
//                   borderRadius: "64px",
//                   background: "#F2F2F3",
//                   color: "#858893",
//                   fontSize: "12px",
//                   width: "200px",
//                   display: "flex",
//                   justifyContent: "space-between",
//                 }}
//               >
//                 <span>Search</span>
//                 <span className="mono">/</span>
//               </span>
//               <span
//                 style={{
//                   padding: "5px 12px",
//                   borderRadius: "64px",
//                   background: "#F2F2F3",
//                   color: "#0D0F10",
//                   fontSize: "12px",
//                 }}
//               >
//                 ● hey.eth
//               </span>
//             </div>

//             <div
//               style={{
//                 position: "relative",
//                 zIndex: 2,
//                 width: "min(306px, 92%)",
//                 margin: "auto",
//                 background: "#fff",
//                 color: "#0D0F10",
//                 borderRadius: "16px",
//                 padding: "16px",
//                 display: "flex",
//                 flexDirection: "column",
//                 gap: "10px",
//                 boxShadow: "0 24px 50px -20px rgba(0,0,0,0.35)",
//               }}
//             >
//               <div
//                 style={{
//                   display: "flex",
//                   justifyContent: "space-between",
//                   alignItems: "center",
//                   borderBottom: "1px solid #ECECEF",
//                   paddingBottom: "8px",
//                   fontSize: "13px",
//                 }}
//               >
//                 <div style={{ display: "flex", gap: "14px" }}>
//                   <span
//                     style={{
//                       borderBottom: "2px solid #9B5DE5",
//                       paddingBottom: "6px",
//                       marginBottom: "-9px",
//                     }}
//                   >
//                     Swap
//                   </span>
//                   <span style={{ color: "#858893" }}>Buy</span>
//                   <span style={{ color: "#858893" }}>Send</span>
//                 </div>
//                 <span style={{ fontSize: "12px", color: "#858893" }}>⚙</span>
//               </div>
//               <div
//                 style={{
//                   display: "flex",
//                   justifyContent: "space-between",
//                   fontSize: "11px",
//                   color: "#858893",
//                 }}
//               >
//                 <span>
//                   Pay :{" "}
//                   <strong style={{ color: "#0D0F10", fontWeight: 500 }}>
//                     hey.eth ›
//                   </strong>
//                 </span>
//                 <span
//                   style={{
//                     padding: "3px 10px",
//                     borderRadius: "64px",
//                     background: "#7C5CFA",
//                     color: "#fff",
//                   }}
//                 >
//                   ETH ›
//                 </span>
//               </div>
//               <div className="tnum" style={{ fontSize: "24px" }}>
//                 0.2
//               </div>
//               <div
//                 style={{
//                   display: "flex",
//                   justifyContent: "space-between",
//                   fontSize: "10px",
//                   color: "#858893",
//                   borderBottom: "1px solid #ECECEF",
//                   paddingBottom: "8px",
//                 }}
//               >
//                 <span>$753.17</span>
//                 <span>
//                   Balance 3.54{" "}
//                   <span
//                     style={{
//                       padding: "1px 6px",
//                       borderRadius: "64px",
//                       background: "#ECECEF",
//                       color: "#0D0F10",
//                     }}
//                   >
//                     Max
//                   </span>
//                 </span>
//               </div>
//               <div
//                 style={{
//                   display: "flex",
//                   justifyContent: "space-between",
//                   fontSize: "10px",
//                   color: "#858893",
//                 }}
//               >
//                 <span>Fee $1.43</span>
//                 <span style={{ color: "#16A34A" }}>Boost · 20s</span>
//               </div>
//               <div
//                 style={{
//                   display: "flex",
//                   justifyContent: "space-between",
//                   fontSize: "11px",
//                   color: "#858893",
//                 }}
//               >
//                 <span>
//                   Receive :{" "}
//                   <strong style={{ color: "#0D0F10", fontWeight: 500 }}>
//                     hey.eth ›
//                   </strong>
//                 </span>
//                 <span
//                   style={{
//                     padding: "3px 10px",
//                     borderRadius: "64px",
//                     background: "#16A34A",
//                     color: "#fff",
//                   }}
//                 >
//                   USDT ›
//                 </span>
//               </div>
//               <div className="tnum" style={{ fontSize: "24px" }}>
//                 753.2
//               </div>
//               <div
//                 style={{
//                   display: "flex",
//                   justifyContent: "space-between",
//                   fontSize: "10px",
//                   color: "#858893",
//                 }}
//               >
//                 <span>$751.68 ▼0.3%</span>
//                 <span>Balance 2,493.12</span>
//               </div>
//               <div
//                 style={{
//                   padding: "10px",
//                   borderRadius: "64px",
//                   background: "#C061F5",
//                   color: "#fff",
//                   textAlign: "center",
//                   fontSize: "13px",
//                 }}
//               >
//                 Swap
//               </div>
//             </div>
//             <div
//               style={{
//                 position: "relative",
//                 zIndex: 2,
//                 fontSize: "10px",
//                 color: "#0D0F10",
//               }}
//             >
//               Terms · Privacy
//             </div>
//           </div>
//         </div>

//         <div
//           className="gallery-frame frame-portrait"
//           style={{ "--i": 1 } as React.CSSProperties}
//         >
//           <div
//             className="frame-inner"
//             style={{
//               background:
//                 "linear-gradient(180deg,#C026D3 0%,#86198F 55%,#67E8F9 100%)",
//               padding: "16px",
//               justifyContent: "space-between",
//               color: "#fff",
//             }}
//           >
//             <StatusBar />
//             <div style={{ textAlign: "center" }}>
//               <div
//                 style={{
//                   fontSize: "30px",
//                   letterSpacing: "-0.04em",
//                   fontWeight: 500,
//                 }}
//               >
//                 Squid
//               </div>
//               <p style={{ fontSize: "12px", opacity: 0.92, marginTop: "4px" }}>
//                 Buy and swap any coin on any chain.
//               </p>
//             </div>
//             <svg
//               viewBox="0 0 200 180"
//               style={{ width: "170px", height: "auto", margin: "0 auto" }}
//               aria-hidden="true"
//             >
//               <defs>
//                 <radialGradient id="sqG" cx="38%" cy="32%" r="65%">
//                   <stop offset="0%" stopColor="#EFFF7A" />
//                   <stop offset="60%" stopColor="#D4FF00" />
//                   <stop offset="100%" stopColor="#84CC16" />
//                 </radialGradient>
//               </defs>
//               <circle cx="115" cy="95" r="42" fill="url(#sqG)" />
//               <circle cx="102" cy="86" r="6" fill="#0D0F10" />
//               <circle cx="122" cy="86" r="6" fill="#0D0F10" />
//               <circle cx="104" cy="84" r="2" fill="#fff" />
//               <circle cx="124" cy="84" r="2" fill="#fff" />
//               <ellipse cx="80" cy="128" rx="16" ry="10" fill="#CCFF00" />
//               <ellipse cx="145" cy="128" rx="16" ry="10" fill="#CCFF00" />
//               <circle
//                 cx="52"
//                 cy="116"
//                 r="14"
//                 fill="#1E293B"
//                 stroke="#D4FF00"
//                 strokeWidth="2"
//               />
//               <circle cx="62" cy="64" r="10" fill="#3396FF" />
//             </svg>
//             <div
//               style={{
//                 padding: "12px",
//                 borderRadius: "64px",
//                 background: "#D4FF00",
//                 color: "#0D0F10",
//                 textAlign: "center",
//                 fontSize: "13px",
//                 fontWeight: 500,
//               }}
//             >
//               Get started
//             </div>
//           </div>
//         </div>

//         <div
//           className="gallery-frame frame-portrait"
//           style={{ "--i": 2 } as React.CSSProperties}
//         >
//           <div
//             className="frame-inner"
//             style={{
//               background: "#fff",
//               color: "#111315",
//               padding: "14px",
//               justifyContent: "space-between",
//               gap: "8px",
//             }}
//           >
//             <StatusBar left="9:41" right="▮▮▮ 5G" />
//             <div
//               style={{
//                 display: "flex",
//                 justifyContent: "space-between",
//                 alignItems: "center",
//               }}
//             >
//               <span style={{ fontSize: "15px", fontWeight: 500 }}>
//                 Exchange
//               </span>
//               <span
//                 style={{
//                   width: "26px",
//                   height: "26px",
//                   borderRadius: "64px",
//                   background: "#F3F4F6",
//                   display: "inline-flex",
//                   alignItems: "center",
//                   justifyContent: "center",
//                   fontSize: "12px",
//                 }}
//               >
//                 ⬡
//               </span>
//             </div>
//             <div
//               style={{
//                 display: "flex",
//                 justifyContent: "space-between",
//                 alignItems: "baseline",
//               }}
//             >
//               <span
//                 style={{
//                   padding: "4px 10px",
//                   borderRadius: "64px",
//                   background: "#F3F4F6",
//                   fontSize: "11px",
//                   fontWeight: 500,
//                 }}
//               >
//                 ETH ⌄
//               </span>
//               <span
//                 className="tnum"
//                 style={{ fontSize: "18px", fontWeight: 500 }}
//               >
//                 $92,049<span style={{ color: "#9CA3AF" }}>.23</span>
//               </span>
//             </div>
//             <div
//               style={{
//                 position: "relative",
//                 height: "1px",
//                 background: "#ECECEF",
//               }}
//             >
//               <span
//                 style={{
//                   position: "absolute",
//                   left: "50%",
//                   top: "50%",
//                   transform: "translate(-50%,-50%)",
//                   width: "24px",
//                   height: "24px",
//                   borderRadius: "64px",
//                   background: "#fff",
//                   border: "1px solid #E5E7EB",
//                   display: "inline-flex",
//                   alignItems: "center",
//                   justifyContent: "center",
//                   fontSize: "11px",
//                 }}
//               >
//                 ↓
//               </span>
//             </div>
//             <div
//               style={{
//                 display: "flex",
//                 justifyContent: "space-between",
//                 alignItems: "baseline",
//               }}
//             >
//               <span
//                 style={{
//                   padding: "4px 10px",
//                   borderRadius: "64px",
//                   background: "#F3F4F6",
//                   fontSize: "11px",
//                   fontWeight: 500,
//                 }}
//               >
//                 USDC ⌄
//               </span>
//               <span
//                 className="tnum"
//                 style={{ fontSize: "18px", fontWeight: 500 }}
//               >
//                 $33,528<span style={{ color: "#9CA3AF" }}>.24</span>
//               </span>
//             </div>
//             <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
//               <div
//                 style={{
//                   flex: 1,
//                   height: "4px",
//                   borderRadius: "64px",
//                   background: "#E5E7EB",
//                   position: "relative",
//                 }}
//               >
//                 <div
//                   style={{
//                     width: "38%",
//                     height: "100%",
//                     borderRadius: "64px",
//                     background: "#C061F5",
//                   }}
//                 />
//                 <span
//                   style={{
//                     position: "absolute",
//                     left: "38%",
//                     top: "50%",
//                     transform: "translate(-50%,-50%)",
//                     width: "16px",
//                     height: "12px",
//                     borderRadius: "64px",
//                     background: "#fff",
//                     border: "1.5px solid #D1D5DB",
//                   }}
//                 />
//               </div>
//               <span style={{ fontSize: "10px", color: "#9CA3AF" }}>Max</span>
//             </div>
//             <div
//               style={{
//                 display: "grid",
//                 gridTemplateColumns: "repeat(3,1fr)",
//                 gap: "6px",
//               }}
//             >
//               {["1", "2", "3", "4", "5", "6", "7", "8", "9", ".", "0", "‹"].map(
//                 (k) => (
//                   <div
//                     key={k}
//                     style={{
//                       padding: "7px 0",
//                       borderRadius: "64px",
//                       background: "#F3F4F6",
//                       textAlign: "center",
//                       fontSize: "14px",
//                       fontWeight: 500,
//                     }}
//                   >
//                     {k}
//                   </div>
//                 ),
//               )}
//             </div>
//             <div
//               style={{
//                 padding: "11px",
//                 borderRadius: "64px",
//                 background: "#C55BF5",
//                 color: "#fff",
//                 textAlign: "center",
//                 fontSize: "13px",
//                 fontWeight: 500,
//               }}
//             >
//               Review
//             </div>
//             <div
//               style={{
//                 display: "flex",
//                 justifyContent: "center",
//                 gap: "6px",
//                 fontSize: "10px",
//                 color: "#9CA3AF",
//               }}
//             >
//               <span>0.1% price impact</span>
//               <span style={{ color: "#A855F7" }}>View details ⌃</span>
//             </div>
//           </div>
//         </div>

//         <div
//           className="gallery-frame frame-portrait"
//           style={{ "--i": 3 } as React.CSSProperties}
//         >
//           <div
//             className="frame-inner"
//             style={{
//               background: "#fff",
//               color: "#111315",
//               padding: "14px",
//               justifyContent: "space-between",
//               gap: "8px",
//             }}
//           >
//             <StatusBar left="9:41" right="▮▮▮ 5G" />
//             <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
//               <span
//                 style={{
//                   width: "26px",
//                   height: "26px",
//                   borderRadius: "64px",
//                   background: "#F3F4F6",
//                   display: "inline-flex",
//                   alignItems: "center",
//                   justifyContent: "center",
//                   fontSize: "12px",
//                 }}
//               >
//                 =
//               </span>
//               <span
//                 style={{
//                   flex: 1,
//                   padding: "6px 10px",
//                   borderRadius: "64px",
//                   background: "#F3F4F6",
//                   color: "#9CA3AF",
//                   fontSize: "11px",
//                 }}
//               >
//                 ⌕ Search
//               </span>
//             </div>
//             <div>
//               <div
//                 style={{
//                   fontSize: "11px",
//                   color: "#A855F7",
//                   fontWeight: 500,
//                   marginBottom: "6px",
//                 }}
//               >
//                 ✦ Top gainers
//               </div>
//               <div
//                 style={{
//                   display: "grid",
//                   gridTemplateColumns: "repeat(3,1fr)",
//                   gap: "6px",
//                 }}
//               >
//                 {[
//                   [
//                     "#1",
//                     "Pudgy Penguins",
//                     "$0.0104",
//                     "34%",
//                     "#3B82F6",
//                     "2,22 14,16 26,20 38,8 50,12 62,4",
//                   ],
//                   [
//                     "#2",
//                     "Collector Crypt",
//                     "$0.54",
//                     "24%",
//                     "#111315",
//                     "2,24 14,14 26,18 38,10 50,6 62,8",
//                   ],
//                   [
//                     "#3",
//                     "FWOG",
//                     "$0.32",
//                     "21%",
//                     "#22C55E",
//                     "2,20 14,12 26,16 38,9 50,11 62,6",
//                   ],
//                 ].map(([rk, n, pr, pc, dot, pts]) => (
//                   <div
//                     key={rk}
//                     style={{
//                       padding: "6px",
//                       borderRadius: "10px",
//                       background: "#FAFAFB",
//                       border: "1px solid #F0F1F4",
//                     }}
//                   >
//                     <div
//                       style={{
//                         display: "flex",
//                         justifyContent: "space-between",
//                         alignItems: "center",
//                         marginBottom: "4px",
//                       }}
//                     >
//                       <span
//                         style={{
//                           width: "16px",
//                           height: "16px",
//                           borderRadius: "64px",
//                           background: dot,
//                           color: "#fff",
//                           fontSize: "8px",
//                           display: "inline-flex",
//                           alignItems: "center",
//                           justifyContent: "center",
//                         }}
//                       >
//                         {rk}
//                       </span>
//                       <span
//                         style={{
//                           fontSize: "9px",
//                           color: "#16A34A",
//                           fontWeight: 500,
//                         }}
//                       >
//                         ▲{pc}
//                       </span>
//                     </div>
//                     <svg
//                       viewBox="0 0 64 26"
//                       style={{
//                         width: "100%",
//                         height: "20px",
//                         display: "block",
//                       }}
//                     >
//                       <polyline
//                         fill="none"
//                         stroke="#16A34A"
//                         strokeWidth="1.8"
//                         points={pts}
//                       />
//                     </svg>
//                     <div
//                       style={{
//                         fontSize: "8.5px",
//                         fontWeight: 500,
//                         whiteSpace: "nowrap",
//                         overflow: "hidden",
//                         textOverflow: "ellipsis",
//                         marginTop: "2px",
//                       }}
//                     >
//                       {n}
//                     </div>
//                     <div style={{ fontSize: "8px", color: "#9CA3AF" }}>
//                       {pr}
//                     </div>
//                   </div>
//                 ))}
//               </div>
//             </div>
//             <div
//               style={{ display: "flex", flexDirection: "column", gap: "7px" }}
//             >
//               <div
//                 style={{ fontSize: "11px", color: "#A855F7", fontWeight: 500 }}
//               >
//                 🔥 Trending
//               </div>
//               {trendingRows.map(([n, sub, price, ch, c, chc]) => (
//                 <div
//                   key={n}
//                   style={{
//                     display: "flex",
//                     alignItems: "center",
//                     justifyContent: "space-between",
//                     fontSize: "10.5px",
//                   }}
//                 >
//                   <div
//                     style={{
//                       display: "flex",
//                       alignItems: "center",
//                       gap: "7px",
//                     }}
//                   >
//                     <span
//                       style={{
//                         width: "22px",
//                         height: "22px",
//                         borderRadius: "64px",
//                         background: c,
//                       }}
//                     />
//                     <div>
//                       <div style={{ fontWeight: 500 }}>{n}</div>
//                       <div style={{ fontSize: "8.5px", color: "#9CA3AF" }}>
//                         {sub}
//                       </div>
//                     </div>
//                   </div>
//                   <div style={{ textAlign: "right" }}>
//                     <div style={{ fontWeight: 500 }}>{price}</div>
//                     <div style={{ fontSize: "8.5px", color: chc }}>{ch}</div>
//                   </div>
//                 </div>
//               ))}
//             </div>
//             <div
//               style={{
//                 margin: "0 auto",
//                 padding: "6px 14px",
//                 borderRadius: "64px",
//                 background: "#F3F4F6",
//                 border: "1px solid #E5E7EB",
//                 display: "flex",
//                 gap: "16px",
//                 fontSize: "12px",
//                 color: "#4B5563",
//               }}
//             >
//               <span style={{ color: "#111315" }}>⌕</span>
//               <span>⊕</span>
//               <span>⇄</span>
//               <span>◷</span>
//               <span>▭</span>
//             </div>
//           </div>
//         </div>
//       </>
//     );
//   }

//   if (project.id === "metadrop") {
//     return (
//       <>
//         <div
//           className="gallery-frame frame-wide"
//           style={{ "--i": 0 } as React.CSSProperties}
//         >
//           <div
//             className="frame-inner"
//             style={{
//               background:
//                 "linear-gradient(135deg,#FF3B8D,#FFB800,#D7FA00,#00F0FF,#A855F7)",
//               padding: "2px",
//             }}
//           >
//             <div
//               style={{
//                 flex: 1,
//                 borderRadius: "11px",
//                 background: "#111316",
//                 padding: "24px",
//                 display: "flex",
//                 flexDirection: "column",
//                 justifyContent: "space-between",
//                 color: "#F2F2F3",
//               }}
//             >
//               <div
//                 style={{
//                   display: "flex",
//                   justifyContent: "space-between",
//                   alignItems: "center",
//                 }}
//               >
//                 <span className="mono" style={{ fontSize: "15px" }}>
//                   ◢◢ METADROP
//                 </span>
//                 <div style={{ display: "flex", gap: "8px" }}>
//                   <span className="tag-pill">COINS</span>
//                   <span className="tag-pill">NFTS</span>
//                 </div>
//               </div>
//               <div>
//                 <p
//                   style={{
//                     fontSize: "32px",
//                     lineHeight: 1.1,
//                     letterSpacing: "-0.03em",
//                     maxWidth: "440px",
//                   }}
//                 >
//                   Launch fair coins &amp; digital collections in minutes.
//                 </p>
//                 <p
//                   style={{
//                     fontSize: "14px",
//                     color: "#858893",
//                     marginTop: "10px",
//                   }}
//                 >
//                   Zero-code bonding curves, anti-bot launches, and instant
//                   liquidity.
//                 </p>
//               </div>
//               <div style={{ display: "flex", gap: "10px" }}>
//                 <span
//                   style={{
//                     padding: "10px 20px",
//                     borderRadius: "64px",
//                     background: "#D7FA00",
//                     color: "#0D0F10",
//                     fontSize: "13px",
//                   }}
//                 >
//                   Launch a coin →
//                 </span>
//                 <span
//                   style={{
//                     padding: "10px 20px",
//                     borderRadius: "64px",
//                     background: "#25282E",
//                     fontSize: "13px",
//                   }}
//                 >
//                   Explore drops
//                 </span>
//               </div>
//             </div>
//           </div>
//         </div>

//         <div
//           className="gallery-frame frame-wide"
//           style={{ "--i": 1 } as React.CSSProperties}
//         >
//           <div
//             className="frame-inner"
//             style={{
//               background: "#14171A",
//               padding: "24px",
//               justifyContent: "space-between",
//               color: "#F2F2F3",
//             }}
//           >
//             <div style={{ display: "flex", justifyContent: "space-between" }}>
//               <span
//                 className="mono"
//                 style={{ fontSize: "12px", color: "#858893" }}
//               >
//                 METADROP TERMINAL
//               </span>
//               <span
//                 style={{
//                   padding: "3px 10px",
//                   borderRadius: "64px",
//                   background: "#D7FA00",
//                   color: "#0D0F10",
//                   fontSize: "11px",
//                 }}
//               >
//                 LIVE
//               </span>
//             </div>
//             <div
//               style={{ display: "flex", flexDirection: "column", gap: "10px" }}
//             >
//               {[
//                 ["$KINETIC", "+142%", "48.2 ETH"],
//                 ["$MONO", "+64%", "19.4 ETH"],
//                 ["$ORBIT", "+38%", "12.1 ETH"],
//               ].map(([t, pc, v]) => (
//                 <div
//                   key={t}
//                   className="mono"
//                   style={{
//                     padding: "14px 16px",
//                     borderRadius: "12px",
//                     background: "#1E2226",
//                     display: "flex",
//                     justifyContent: "space-between",
//                     fontSize: "13px",
//                   }}
//                 >
//                   <span>{t}</span>
//                   <span style={{ color: "#D7FA00" }}>{pc}</span>
//                   <span style={{ color: "#858893" }}>{v}</span>
//                 </div>
//               ))}
//             </div>
//             <div
//               style={{
//                 padding: "12px",
//                 borderRadius: "64px",
//                 background: "#D7FA00",
//                 color: "#0D0F10",
//                 textAlign: "center",
//                 fontSize: "13px",
//               }}
//             >
//               Buy $KINETIC
//             </div>
//           </div>
//         </div>
//       </>
//     );
//   }

//   if (project.id === "zora") {
//     return (
//       <>
//         <div
//           className="gallery-frame frame-portrait"
//           style={{ "--i": 0 } as React.CSSProperties}
//         >
//           <div
//             className="frame-inner"
//             style={{
//               background:
//                 "linear-gradient(135deg,#18121E 0%,#2D202A 32%,#76E2F4 44%,#17151C 52%,#F9A8D4 72%,#38BDF8 100%)",
//               color: "#F2F2F3",
//               padding: "16px",
//               justifyContent: "space-between",
//             }}
//           >
//             <StatusBar />
//             <div
//               style={{
//                 margin: "auto 0",
//                 padding: "18px",
//                 borderRadius: "16px",
//                 background: "rgba(13,15,16,0.72)",
//                 border: "1px solid rgba(255,255,255,0.16)",
//               }}
//             >
//               <p
//                 style={{
//                   fontSize: "22px",
//                   lineHeight: 1.1,
//                   letterSpacing: "-0.03em",
//                 }}
//               >
//                 Collect onchain culture.
//               </p>
//               <p
//                 style={{ fontSize: "12px", color: "#D4D4D8", marginTop: "6px" }}
//               >
//                 Discover, mint, and trade daily editions.
//               </p>
//             </div>
//             <div
//               style={{
//                 padding: "11px",
//                 borderRadius: "64px",
//                 background: "#F2F2F3",
//                 color: "#0D0F10",
//                 textAlign: "center",
//                 fontSize: "12px",
//                 fontWeight: 500,
//               }}
//             >
//               Get started
//             </div>
//           </div>
//         </div>

//         <div
//           className="gallery-frame frame-portrait"
//           style={{ "--i": 1 } as React.CSSProperties}
//         >
//           <div
//             className="frame-inner"
//             style={{
//               background: "#FFFFFF",
//               color: "#0D0F10",
//               padding: "16px",
//               justifyContent: "space-between",
//             }}
//           >
//             <StatusBar />
//             <div
//               style={{
//                 padding: "8px 12px",
//                 borderRadius: "64px",
//                 background: "#F3F4F6",
//                 border: "1px solid #E5E7EB",
//                 color: "#858893",
//                 fontSize: "12px",
//               }}
//             >
//               ⌕ Search
//             </div>
//             <div
//               style={{
//                 height: "164px",
//                 borderRadius: "16px",
//                 background: "linear-gradient(135deg,#FCE7F3,#DDD6FE,#BAE6FD)",
//                 display: "flex",
//                 alignItems: "center",
//                 justifyContent: "center",
//               }}
//             >
//               <div
//                 style={{
//                   width: "76px",
//                   height: "76px",
//                   borderRadius: "64px",
//                   background:
//                     "radial-gradient(circle at 30% 30%,#F472B6,#7C3AED 70%,#1E1B4B)",
//                 }}
//               />
//             </div>
//             <div>
//               <p style={{ fontSize: "18px", letterSpacing: "-0.02em" }}>
//                 Explore Feed
//               </p>
//               <p
//                 style={{ fontSize: "12px", color: "#858893", marginTop: "4px" }}
//               >
//                 Curated daily editions
//               </p>
//             </div>
//             <div
//               style={{
//                 padding: "11px",
//                 borderRadius: "64px",
//                 background: "#0D0F10",
//                 color: "#fff",
//                 textAlign: "center",
//                 fontSize: "12px",
//               }}
//             >
//               Mint edition
//             </div>
//           </div>
//         </div>

//         {[
//           [
//             "Collectible",
//             "#FFFFFF",
//             "#384270",
//             "0.000777 ETH · Open Edition",
//             2,
//           ],
//           [
//             "Creator Profile",
//             "#14171A",
//             "#D7FA00",
//             "142 Collected · 18 Created",
//             3,
//           ],
//         ].map(([title, bg, orb, sub, idx]) => {
//           const lt = bg === "#FFFFFF";
//           const ink = lt ? "#0D0F10" : "#F2F2F3";
//           return (
//             <div
//               key={String(title)}
//               className="gallery-frame frame-portrait"
//               style={{ "--i": idx } as React.CSSProperties}
//             >
//               <div
//                 className="frame-inner"
//                 style={{
//                   background: String(bg),
//                   color: ink,
//                   padding: "16px",
//                   justifyContent: "space-between",
//                 }}
//               >
//                 <StatusBar />
//                 <div
//                   style={{
//                     height: "170px",
//                     borderRadius: "16px",
//                     background: lt ? "#F3F4F6" : "#1E2126",
//                     display: "flex",
//                     alignItems: "center",
//                     justifyContent: "center",
//                   }}
//                 >
//                   <div
//                     style={{
//                       width: "82px",
//                       height: "82px",
//                       borderRadius: "64px",
//                       background: String(orb),
//                     }}
//                   />
//                 </div>
//                 <div>
//                   <p style={{ fontSize: "18px", letterSpacing: "-0.02em" }}>
//                     {title}
//                   </p>
//                   <p
//                     style={{
//                       fontSize: "12px",
//                       color: "#858893",
//                       marginTop: "4px",
//                     }}
//                   >
//                     {sub}
//                   </p>
//                 </div>
//                 <div
//                   style={{
//                     padding: "11px",
//                     borderRadius: "64px",
//                     background: ink,
//                     color: String(bg),
//                     textAlign: "center",
//                     fontSize: "12px",
//                   }}
//                 >
//                   Collect
//                 </div>
//               </div>
//             </div>
//           );
//         })}
//       </>
//     );
//   }

//   if (project.id === "status") {
//     return (
//       <>
//         {[
//           [
//             "Status Chats",
//             "#F2F2F3",
//             "#4360DF",
//             "End-to-end encrypted messaging",
//           ],
//           ["Status Wallet", "#F2F2F3", "#0D0F10", "Multi-asset Keycard vault"],
//           ["Private Chat", "#15181C", "#4360DF", "Zero-metadata Waku relay"],
//           ["Communities", "#15181C", "#B49BFF", "Token-gated governance"],
//         ].map(([title, bg, accent, sub], idx) => {
//           const lt = bg === "#F2F2F3";
//           const ink = lt ? "#0D0F10" : "#F2F2F3";
//           return (
//             <div
//               key={title}
//               className="gallery-frame frame-portrait"
//               style={{ "--i": idx } as React.CSSProperties}
//             >
//               <div
//                 className="frame-inner"
//                 style={{
//                   background: bg,
//                   color: ink,
//                   padding: "16px",
//                   justifyContent: "space-between",
//                 }}
//               >
//                 <StatusBar />
//                 <div
//                   style={{
//                     display: "flex",
//                     flexDirection: "column",
//                     gap: "10px",
//                   }}
//                 >
//                   <span
//                     style={{
//                       padding: "5px 12px",
//                       borderRadius: "64px",
//                       background: accent,
//                       color: "#F2F2F3",
//                       fontSize: "12px",
//                       width: "fit-content",
//                     }}
//                   >
//                     {title}
//                   </span>
//                   <div
//                     style={{
//                       padding: "12px",
//                       borderRadius: "12px",
//                       background: lt ? "#E5E7EB" : "#23272E",
//                       fontSize: "12px",
//                     }}
//                   >
//                     {sub}
//                   </div>
//                   <div
//                     style={{
//                       padding: "12px",
//                       borderRadius: "12px",
//                       background: accent,
//                       color: "#F2F2F3",
//                       fontSize: "12px",
//                       alignSelf: "flex-end",
//                     }}
//                   >
//                     Verified onchain ✓
//                   </div>
//                 </div>
//                 <span
//                   className="mono"
//                   style={{ fontSize: "11px", color: "#858893" }}
//                 >
//                   Status Mobile
//                 </span>
//               </div>
//             </div>
//           );
//         })}
//       </>
//     );
//   }

//   if (project.id === "opera") {
//     return (
//       <>
//         <div
//           className="gallery-frame frame-wide"
//           style={{ "--i": 0 } as React.CSSProperties}
//         >
//           <div
//             className="frame-inner"
//             style={{
//               background: "#181B1F",
//               border: "1px solid #353940",
//               color: "#F2F2F3",
//             }}
//           >
//             <div
//               style={{
//                 height: "34px",
//                 background: "#23272C",
//                 padding: "0 14px",
//                 display: "flex",
//                 alignItems: "center",
//                 justifyContent: "space-between",
//               }}
//             >
//               <div style={{ display: "flex", gap: "6px" }}>
//                 <span
//                   style={{
//                     width: "9px",
//                     height: "9px",
//                     borderRadius: "64px",
//                     background: "#FF5F56",
//                   }}
//                 />
//                 <span
//                   style={{
//                     width: "9px",
//                     height: "9px",
//                     borderRadius: "64px",
//                     background: "#FFBD2E",
//                   }}
//                 />
//                 <span
//                   style={{
//                     width: "9px",
//                     height: "9px",
//                     borderRadius: "64px",
//                     background: "#27C93F",
//                   }}
//                 />
//               </div>
//               <span
//                 className="mono"
//                 style={{ fontSize: "11px", color: "#858893" }}
//               >
//                 opera://reborn-macos
//               </span>
//               <span style={{ width: "30px" }} />
//             </div>
//             <div style={{ flex: 1, display: "flex" }}>
//               <div
//                 style={{
//                   width: "46px",
//                   background: "#121417",
//                   borderRight: "1px solid #2A2E34",
//                   display: "flex",
//                   flexDirection: "column",
//                   alignItems: "center",
//                   paddingTop: "14px",
//                   gap: "12px",
//                 }}
//               >
//                 <span
//                   style={{
//                     width: "16px",
//                     height: "16px",
//                     borderRadius: "64px",
//                     border: "2.5px solid #FF1B2D",
//                   }}
//                 />
//                 <span
//                   style={{
//                     width: "14px",
//                     height: "14px",
//                     borderRadius: "4px",
//                     background: "#383A42",
//                   }}
//                 />
//                 <span
//                   style={{
//                     width: "14px",
//                     height: "14px",
//                     borderRadius: "4px",
//                     background: "#383A42",
//                   }}
//                 />
//               </div>
//               <div
//                 style={{
//                   flex: 1,
//                   padding: "22px",
//                   display: "grid",
//                   gridTemplateColumns: "repeat(3,1fr)",
//                   gap: "12px",
//                   alignContent: "center",
//                 }}
//               >
//                 {[
//                   "Speed Dial",
//                   "WhatsApp",
//                   "Messenger",
//                   "Telegram",
//                   "News",
//                   "Bookmarks",
//                 ].map((t) => (
//                   <div
//                     key={t}
//                     style={{
//                       padding: "18px 14px",
//                       borderRadius: "12px",
//                       background: "#25262D",
//                       border: "1px solid #383A42",
//                       fontSize: "13px",
//                     }}
//                   >
//                     {t}
//                   </div>
//                 ))}
//               </div>
//             </div>
//           </div>
//         </div>

//         <div
//           className="gallery-frame frame-portrait"
//           style={{ "--i": 1 } as React.CSSProperties}
//         >
//           <div
//             className="frame-inner"
//             style={{
//               background: "#14171A",
//               padding: "22px",
//               justifyContent: "space-between",
//               color: "#F2F2F3",
//             }}
//           >
//             <span
//               style={{
//                 fontSize: "24px",
//                 fontStyle: "italic",
//                 color: "#FF1B2D",
//               }}
//             >
//               Opera
//             </span>
//             <p style={{ fontSize: "16px", lineHeight: 1.4 }}>
//               Integrated sidebar messengers &amp; dark-mode macOS chrome
//               designed from the ground up.
//             </p>
//             <span
//               className="mono"
//               style={{ fontSize: "11px", color: "#858893" }}
//             >
//               CODENAME “REBORN”
//             </span>
//           </div>
//         </div>
//       </>
//     );
//   }

//   // Generic showcase card for projects added in the admin without custom image slides
//   return (
//     <div
//       className="gallery-frame frame-wide"
//       style={{ "--i": 0 } as React.CSSProperties}
//     >
//       <div
//         className="frame-inner"
//         style={{
//           background: project.bg,
//           border: `1px solid ${project.bd}`,
//           padding: "28px",
//           justifyContent: "space-between",
//           color: "#F2F0ED",
//         }}
//       >
//         <div
//           style={{
//             display: "flex",
//             justifyContent: "space-between",
//             alignItems: "center",
//           }}
//         >
//           <span className="mono" style={{ fontSize: "12px", color: "#A1A0A0" }}>
//             {project.position}
//           </span>
//           <span className="mono" style={{ fontSize: "12px", color: "#A1A0A0" }}>
//             {project.time}
//           </span>
//         </div>
//         <div
//           style={{
//             display: "flex",
//             flexDirection: "column",
//             gap: "12px",
//             maxWidth: "520px",
//           }}
//         >
//           <h3
//             style={{
//               fontSize: "clamp(28px, 3.2vw, 42px)",
//               fontWeight: 600,
//               letterSpacing: "-0.03em",
//               fontStyle: project.italic ? "italic" : "normal",
//             }}
//           >
//             {project.name}
//           </h3>
//           <p style={{ fontSize: "14px", lineHeight: 1.5, color: "#C4C2BF" }}>
//             {project.scope}
//           </p>
//         </div>
//         <div style={{ display: "flex", gap: "8px", flexWrap: "wrap" }}>
//           {project.tags.map((tag) => (
//             <span
//               key={tag}
//               className="mono"
//               style={{
//                 padding: "4px 10px",
//                 borderRadius: "64px",
//                 border: `1px solid ${project.bd}`,
//                 fontSize: "11px",
//                 color: "#C4C2BF",
//               }}
//             >
//               {tag}
//             </span>
//           ))}
//         </div>
//       </div>
//     </div>
//   );
// }

// interface FolderLayoutMetric {
//   project: PortfolioProject;
//   tab: TabGeometry;
//   tf: FolderTransformResult;
//   prevY: number;
//   desktop: boolean;
//   clipOuter?: string;
//   clipInner?: string;
// }

// interface MeasuredFolderGeometry {
//   weights: number[];
//   containerWidth: number;
//   tabH: number;
//   sl: number;
//   sr: number;
//   rOut: number;
//   rC: number;
//   rTop: number;
//   cardSizes: Array<{ w: number; h: number }>;
// }

// function readCssNum(
//   styles: CSSStyleDeclaration,
//   name: string,
//   fallback: number,
// ): number {
//   const value = Number.parseFloat(styles.getPropertyValue(name));
//   return Number.isNaN(value) ? fallback : value;
// }

// function measureLabelWidth(el: HTMLSpanElement | null): number | null {
//   if (!el) return null;
//   if (el.firstChild) {
//     const range = document.createRange();
//     range.selectNodeContents(el);
//     const width = range.getBoundingClientRect().width;
//     if (width > 0) return width;
//   }
//   const rectWidth = el.getBoundingClientRect().width;
//   return rectWidth > 0 ? rectWidth : null;
// }

// interface FolderSheetProps {
//   project: PortfolioProject;
//   index: number;
//   count: number;
//   metric: FolderLayoutMetric | null;
//   viewportHeight: number;
//   activeIndex: number | null;
//   hoveredIndex: number | null;
//   introStarted: boolean;
//   booted: boolean;
//   isResizing: boolean;
//   reduceMotion: boolean;
//   aboutOpen: boolean;
//   aboutTransit: boolean;
//   onOpenProject: (index: number) => void;
//   onHoverProject: (index: number | null) => void;
//   onRegisterSheet: (index: number, el: HTMLElement | null) => void;
//   onRegisterLabel: (index: number, el: HTMLSpanElement | null) => void;
//   onRegisterTrack: (index: number, el: HTMLDivElement | null) => void;
//   onTrackMouseDown: (
//     index: number,
//     e: React.MouseEvent<HTMLDivElement>,
//   ) => void;
//   onTrackClickCapture: (e: React.MouseEvent<HTMLDivElement>) => void;
// }

// function FolderSheet({
//   project,
//   index,
//   count,
//   metric: m,
//   viewportHeight,
//   activeIndex,
//   hoveredIndex,
//   introStarted,
//   booted,
//   isResizing,
//   reduceMotion,
//   aboutOpen,
//   aboutTransit,
//   onOpenProject,
//   onHoverProject,
//   onRegisterSheet,
//   onRegisterLabel,
//   onRegisterTrack,
//   onTrackMouseDown,
//   onTrackClickCapture,
// }: FolderSheetProps) {
//   const localTrackRef = useRef<HTMLDivElement | null>(null);
//   const [scopeRef, animateFrames] = useAnimate<HTMLDivElement>();
//   const isActive = activeIndex === index;
//   const isOpen = activeIndex !== null;
//   const isFront = isOpen && activeIndex !== null && index < activeIndex;
//   const isBack = isOpen && activeIndex !== null && index > activeIndex;
//   const isHovered = hoveredIndex === index && !isActive;

//   const { scrollXProgress } = useScroll({ container: localTrackRef });
//   const smoothScrollProgress = useSpring(scrollXProgress, {
//     stiffness: 280,
//     damping: 32,
//     restDelta: 0.001,
//   });

//   const setSheetRef = useCallback(
//     (el: HTMLElement | null) => {
//       onRegisterSheet(index, el);
//     },
//     [index, onRegisterSheet],
//   );

//   const setLabelRef = useCallback(
//     (el: HTMLSpanElement | null) => {
//       onRegisterLabel(index, el);
//     },
//     [index, onRegisterLabel],
//   );

//   const setTrackRef = useCallback(
//     (el: HTMLDivElement | null) => {
//       localTrackRef.current = el;
//       onRegisterTrack(index, el);
//     },
//     [index, onRegisterTrack],
//   );

//   // Staggered spring-like frame entrance when this folder opens
//   useEffect(() => {
//     if (!scopeRef.current) return;
//     if (isActive && !reduceMotion) {
//       animateFrames(
//         ".gallery-frame",
//         { opacity: [0, 1], x: [26, 0], scale: [0.975, 1] },
//         {
//           duration: 0.48,
//           delay: stagger(0.05, { startDelay: 0.12 }),
//           ease: [0.22, 1, 0.36, 1],
//         },
//       );
//     } else {
//       animateFrames(
//         ".gallery-frame",
//         { opacity: 1, x: 0, scale: 1 },
//         { duration: 0 },
//       );
//     }
//   }, [isActive, reduceMotion, animateFrames, scopeRef]);

//   const hoveredTop = Boolean(
//     m &&
//     isOpen &&
//     m.desktop &&
//     activeIndex !== null &&
//     index < activeIndex &&
//     isHovered,
//   );

//   const fillColor = isActive ? "#2B2C33" : project.bg;
//   const strokeColor = isActive
//     ? "#666875"
//     : hoveredTop || isHovered
//       ? "#737583"
//       : project.bd;

//   // Compute physical target position + neighbor-parting ripple in closed stack
//   const isHiddenInHome = m ? m.tf.isHiddenInHome && !(m.desktop && aboutOpen) : false;
//   const mobileAbout = Boolean(m && !m.desktop && aboutOpen);
//   const desktopAbout = Boolean(m && m.desktop && aboutOpen);
//   const targetY = m
//     ? desktopAbout
//       ? viewportHeight - DESKTOP_TAB_HEIGHT
//       : introStarted && !mobileAbout
//         ? m.tf.y
//         : viewportHeight + 80
//     : 1200;
//   const targetTilt = m ? (mobileAbout || desktopAbout ? 0 : m.tf.tilt) : -15;

//   let delay = 0;
//   if (m && !reduceMotion && !isResizing && introStarted) {
//     if (!booted) {
//       delay = (250 + index * 90) / 1000;
//     } else if (hoveredIndex === null) {
//       const goingUp = m.tf.y < m.prevY;
//       delay = (goingUp ? index : count - 1 - index) * 0.028;
//     }
//   }

//   const sheetTransition =
//     !m || !introStarted || isResizing || reduceMotion
//       ? { duration: 0 }
//       : (aboutOpen || aboutTransit)
//         ? {
//             duration: 0.65,
//             ease: [0.22, 1, 0.36, 1] as const,
//             // open: bottom card leaves first; close: top card returns first
//             delay: aboutOpen ? (count - 1 - index) * 0.025 : index * 0.025,
//           }
//       : hoveredIndex !== null && !isOpen
//         ? {
//             type: "spring" as const,
//             stiffness: 340,
//             damping: 28,
//             mass: 0.78,
//             delay: 0,
//           }
//         : !booted
//           ? {
//               type: "spring" as const,
//               stiffness: 220,
//               damping: 25,
//               mass: 0.9,
//               delay,
//             }
//           : {
//               type: "spring" as const,
//               stiffness: 260,
//               damping: 27,
//               mass: 0.85,
//               delay,
//             };

//   const opacityTransition =
//     !m || !introStarted || isResizing || reduceMotion
//       ? { duration: 0 }
//       : {
//           duration: 0.24,
//           ease: [0.22, 1, 0.36, 1] as const,
//           delay: isHiddenInHome ? 0 : delay,
//         };

//   return (
//     <motion.section
//       ref={setSheetRef}
//       className={`folder-sheet${isActive ? " is-active" : ""}${isFront ? " is-front" : ""}${
//         isBack ? " is-back" : ""
//       }${isHovered ? " is-hovered" : ""}`}
//       aria-current={isActive ? "true" : "false"}
//       aria-hidden={isHiddenInHome ? "true" : undefined}
//       style={
//         {
//           zIndex: (index + 1) * 10,
//           transformPerspective: m?.tf.perspective ?? 1200,
//           visibility: m ? "visible" : "hidden",
//           pointerEvents: isHiddenInHome || mobileAbout ? "none" : undefined,
//           "--i": index,
//           "--gt-l": m ? `${m.tab.left}px` : "48px",
//           "--gt-w": m ? `${m.tab.width}px` : "140px",
//           "--gt-body": m ? `${m.tf.bodyHeight}px` : "600px",
//           "--card-fill": fillColor,
//           "--card-edge": strokeColor,
//           ...(m?.clipOuter
//             ? { "--clip-outer": m.clipOuter, "--clip-inner": m.clipInner }
//             : {}),
//         } as React.CSSProperties
//       }
//       initial={false}
//       animate={{
//         y: targetY,
//         rotateX: targetTilt,
//         opacity: isHiddenInHome ? 0 : 1,
//       }}
//       transition={{
//         ...sheetTransition,
//         opacity: opacityTransition,
//       }}
//     >
//       <div className="folder-tab">
//         <motion.button
//           type="button"
//           tabIndex={isActive || isHiddenInHome ? -1 : 0}
//           style={isHiddenInHome || mobileAbout ? { pointerEvents: "none" } : undefined}
//           onClick={() => {
//             if (!isActive && !isHiddenInHome) onOpenProject(index);
//           }}
//           onMouseEnter={() => {
//             if (!isActive && !isHiddenInHome) onHoverProject(index);
//           }}
//           onMouseLeave={() => {
//             if (hoveredIndex === index) onHoverProject(null);
//           }}
//           onBlur={() => {
//             if (hoveredIndex === index) onHoverProject(null);
//           }}
//           whileTap={!isActive && !isHiddenInHome ? { scale: 0.985 } : undefined}
//           className={`folder-tab-hit${project.italic ? " is-italic" : ""}`}
//           aria-label={`Open ${project.name} case study`}
//           aria-expanded={isActive}
//         >
//           <span ref={setLabelRef} className="folder-tab-name">
//             {project.name}
//           </span>
//           {isActive && (
//             <motion.span
//               layoutId="activeFolderUnderline"
//               className="folder-tab-underline"
//               transition={{ type: "spring", stiffness: 420, damping: 32 }}
//             />
//           )}
//         </motion.button>
//       </div>

//       <div
//         ref={scopeRef}
//         className="folder-body"
//         style={isHiddenInHome ? { pointerEvents: "none" } : undefined}
//         onClick={() => {
//           if (activeIndex === null && !isHiddenInHome) onOpenProject(index);
//         }}
//       >
//         <div
//           ref={setTrackRef}
//           className="gallery-track"
//           onMouseDown={(e) => onTrackMouseDown(index, e)}
//           onClickCapture={onTrackClickCapture}
//         >
//           <ProjectSlides project={project} />

//           {/* Structured Project Info Card */}
//           <div
//             className="gallery-frame frame-info"
//             style={{ "--i": 4 } as React.CSSProperties}
//           >
//             <div className="work-scope">
//               <h3>Scope</h3>
//               <p>{project.scope}</p>
//             </div>

//             <div
//               className="work-tags"
//               aria-label={`${project.name} disciplines`}
//             >
//               {project.tags.map((tag) => (
//                 <span key={tag} className="tag-pill">
//                   {tag}
//                 </span>
//               ))}
//             </div>

//             <div className="work-pills">
//               <div className="pill-row">
//                 <h3>Position</h3>
//                 <h3>{project.position}</h3>
//               </div>
//               <div className="pill-row">
//                 <h3>Time</h3>
//                 <h3 className="time mono">{project.time}</h3>
//               </div>
//               {project.collaborators.length > 0 && (
//                 <div className="pill-row">
//                   <h3>With</h3>
//                   <div className="friends">
//                     {project.collaborators.map((friend) => (
//                       <motion.a
//                         key={friend.label}
//                         className="friend"
//                         href={friend.href}
//                         target="_blank"
//                         rel="noopener noreferrer"
//                         title={friend.label}
//                         aria-label={friend.label}
//                         whileHover={{ y: -4, scale: 1.08 }}
//                         whileTap={{ scale: 0.94 }}
//                         transition={{
//                           type: "spring",
//                           stiffness: 420,
//                           damping: 24,
//                         }}
//                       >
//                         {friend.label
//                           .replace(/^[^A-Za-z0-9]+/, "")
//                           .charAt(0)
//                           .toUpperCase()}
//                       </motion.a>
//                     ))}
//                   </div>
//                 </div>
//               )}
//             </div>

//             <div className="work-links">
//               {project.links.map((link, n) => (
//                 <motion.a
//                   key={link.label}
//                   className={`link${n === 0 ? " primary" : ""}`}
//                   href={link.href}
//                   target="_blank"
//                   rel="noopener noreferrer"
//                   whileHover={{ y: -1 }}
//                   whileTap={{ scale: 0.97 }}
//                   transition={{ type: "spring", stiffness: 420, damping: 26 }}
//                 >
//                   <h3>{link.label}</h3>
//                   <span aria-hidden="true">↗</span>
//                 </motion.a>
//               ))}
//             </div>
//           </div>
//         </div>

//         <AnimatePresence>
//           {isActive && (
//             <motion.div
//               className="gallery-progress-track"
//               initial={{ opacity: 0, scaleX: 0.9 }}
//               animate={{ opacity: 1, scaleX: 1 }}
//               exit={{ opacity: 0 }}
//               transition={{ duration: 0.3, delay: 0.18 }}
//               aria-hidden="true"
//             >
//               <motion.div
//                 className="gallery-progress-fill"
//                 style={{ scaleX: smoothScrollProgress }}
//               />
//             </motion.div>
//           )}
//         </AnimatePresence>
//       </div>
//     </motion.section>
//   );
// }

// export const FolderCabinet = forwardRef<
//   FolderCabinetHandle,
//   FolderCabinetProps
// >(function FolderCabinet(
//   {
//     viewport,
//     activeIndex,
//     prevActiveIndex,
//     hoveredIndex,
//     introStarted,
//     booted,
//     isResizing,
//     reduceMotion,
//     flashedKey,
//     aboutOpen,
//     aboutTransit,
//     heroBottom,
//     onOpenProject,
//     onCloseProject,
//     onHoverProject,
//     onKeyClusterClick,
//   },
//   ref,
// ) {
//   const { projects } = usePortfolioContent();
//   const cabinetRef = useRef<HTMLElement | null>(null);
//   const sheetRefs = useRef<(HTMLElement | null)[]>([]);
//   const labelRefs = useRef<(HTMLSpanElement | null)[]>([]);
//   const trackRefs = useRef<(HTMLDivElement | null)[]>([]);
//   const [measured, setMeasured] = useState<MeasuredFolderGeometry | null>(null);
//   const dragStateRef = useRef<{
//     activeTrack: HTMLDivElement | null;
//     startX: number;
//     startScroll: number;
//     moved: boolean;
//   }>({ activeTrack: null, startX: 0, startScroll: 0, moved: false });
//   const activeIndexRef = useRef(activeIndex);

//   useEffect(() => {
//     activeIndexRef.current = activeIndex;
//   }, [activeIndex]);

//   useImperativeHandle(ref, () => ({
//     stepGallery(dir: -1 | 1) {
//       const idx = activeIndexRef.current;
//       if (idx === null) return;
//       const track = trackRefs.current[idx];
//       if (!track) return;
//       track.scrollBy({
//         left: dir * Math.max(300, track.clientWidth * 0.55),
//         behavior: reduceMotion ? "auto" : "smooth",
//       });
//     },
//     resetScroll(index: number) {
//       const track = trackRefs.current[index];
//       if (track) track.scrollTo({ left: 0 });
//     },
//   }));

//   // Native wheel-to-horizontal-scroll & click-and-drag panning with clean cleanup
//   useEffect(() => {
//     const tracks = trackRefs.current;
//     const wheelCleanups: Array<() => void> = [];

//     tracks.forEach((track, i) => {
//       if (!track) return;
//       const onWheel = (e: WheelEvent) => {
//         if (activeIndexRef.current !== i) return;
//         if (Math.abs(e.deltaY) > Math.abs(e.deltaX)) {
//           e.preventDefault();
//           track.scrollLeft += e.deltaY;
//         }
//       };
//       track.addEventListener("wheel", onWheel, { passive: false });
//       wheelCleanups.push(() => track.removeEventListener("wheel", onWheel));
//     });

//     const onMouseMove = (e: MouseEvent) => {
//       const drag = dragStateRef.current;
//       if (!drag.activeTrack) return;
//       drag.moved = true;
//       drag.activeTrack.scrollLeft = drag.startScroll - (e.pageX - drag.startX);
//     };

//     const onMouseUp = () => {
//       const drag = dragStateRef.current;
//       if (!drag.activeTrack) return;
//       drag.activeTrack.style.scrollSnapType = "";
//       drag.activeTrack = null;
//       window.setTimeout(() => {
//         dragStateRef.current.moved = false;
//       }, 0);
//     };

//     window.addEventListener("mousemove", onMouseMove);
//     window.addEventListener("mouseup", onMouseUp);

//     return () => {
//       wheelCleanups.forEach((fn) => fn());
//       window.removeEventListener("mousemove", onMouseMove);
//       window.removeEventListener("mouseup", onMouseUp);
//     };
//   }, [projects.length]);

//   const isOpen = activeIndex !== null;
//   const count = projects.length;

//   const registerSheet = useCallback((index: number, el: HTMLElement | null) => {
//     sheetRefs.current[index] = el;
//   }, []);

//   const registerLabel = useCallback(
//     (index: number, el: HTMLSpanElement | null) => {
//       labelRefs.current[index] = el;
//     },
//     [],
//   );

//   const registerTrack = useCallback(
//     (index: number, el: HTMLDivElement | null) => {
//       trackRefs.current[index] = el;
//     },
//     [],
//   );

//   const measureGeometry = useCallback(() => {
//     const cabinetEl = cabinetRef.current;
//     if (!cabinetEl || !viewport) return;

//     const desktop = viewport.w > 768;
//     const styles = getComputedStyle(cabinetEl);
//     const tabH = readCssNum(
//       styles,
//       "--gallery-tab",
//       desktop ? DESKTOP_TAB_HEIGHT : MOBILE_TAB_HEIGHT,
//     );
//     const sl = readCssNum(
//       styles,
//       "--gt-slant-l",
//       desktop ? DESKTOP_SLANT_L : MOBILE_SLANT_L,
//     );
//     const sr = readCssNum(
//       styles,
//       "--gt-slant-r",
//       desktop ? DESKTOP_SLANT_R : MOBILE_SLANT_R,
//     );
//     const rOut = readCssNum(styles, "--gt-r-out", TAB_RADII.rOut);
//     const rC = readCssNum(styles, "--gt-r-c", TAB_RADII.rC);
//     const rTop = readCssNum(styles, "--gt-r-top", TAB_RADII.rTop);
//     const containerWidth = cabinetEl.clientWidth || viewport.w;

//     const weights = projects.map((project, i) => {
//       const labelW = measureLabelWidth(labelRefs.current[i]);
//       return labelW !== null
//         ? labelW + LABEL_PAD
//         : Math.max(88, project.mobileTabW - MOBILE_TAB_EXTRA);
//     });

//     const cardSizes = projects.map((_, i) => {
//       const sheet = sheetRefs.current[i];
//       return {
//         w: sheet?.offsetWidth || containerWidth,
//         h: sheet?.offsetHeight || viewport.h,
//       };
//     });

//     setMeasured((prev) => {
//       if (
//         prev &&
//         prev.containerWidth === containerWidth &&
//         prev.tabH === tabH &&
//         prev.sl === sl &&
//         prev.sr === sr &&
//         prev.rOut === rOut &&
//         prev.rC === rC &&
//         prev.rTop === rTop &&
//         prev.weights.length === weights.length &&
//         prev.weights.every((w, i) => Math.abs(w - weights[i]) < 0.25) &&
//         prev.cardSizes.length === cardSizes.length &&
//         prev.cardSizes.every(
//           (s, i) =>
//             Math.abs(s.w - cardSizes[i].w) < 0.5 &&
//             Math.abs(s.h - cardSizes[i].h) < 0.5,
//         )
//       ) {
//         return prev;
//       }
//       return {
//         weights,
//         containerWidth,
//         tabH,
//         sl,
//         sr,
//         rOut,
//         rC,
//         rTop,
//         cardSizes,
//       };
//     });
//   }, [projects, viewport]);

//   useLayoutEffect(() => {
//     measureGeometry();
//   }, [measureGeometry]);

//   useEffect(() => {
//     let cancelled = false;
//     document.fonts?.ready.then(() => {
//       if (!cancelled) measureGeometry();
//     });
//     return () => {
//       cancelled = true;
//     };
//   }, [measureGeometry]);

//   const handleTrackMouseDown = useCallback(
//     (index: number, e: React.MouseEvent<HTMLDivElement>) => {
//       if (activeIndexRef.current !== index) return;
//       const track = trackRefs.current[index];
//       if (!track) return;
//       dragStateRef.current = {
//         activeTrack: track,
//         startX: e.pageX,
//         startScroll: track.scrollLeft,
//         moved: false,
//       };
//       track.style.scrollSnapType = "none";
//     },
//     [],
//   );

//   const handleTrackClickCapture = useCallback(
//     (e: React.MouseEvent<HTMLDivElement>) => {
//       if (dragStateRef.current.moved) {
//         e.preventDefault();
//         e.stopPropagation();
//         dragStateRef.current.moved = false;
//       }
//     },
//     [],
//   );

//   const slopes = useMemo<TabSlopes>(() => {
//     const desktop = (viewport?.w ?? 1200) > 768;
//     return computeTabSlopes(
//       desktop,
//       measured
//         ? { h: measured.tabH, sl: measured.sl, sr: measured.sr }
//         : undefined,
//     );
//   }, [measured, viewport]);

//   const layoutMetrics = useMemo<FolderLayoutMetric[] | null>(() => {
//     if (!viewport) return null;
//     const desktop = viewport.w > 768;
//     const containerWidth = measured?.containerWidth ?? viewport.w;
//     const rOut = measured?.rOut ?? TAB_RADII.rOut;
//     const rC = measured?.rC ?? TAB_RADII.rC;
//     const rTop = measured?.rTop ?? TAB_RADII.rTop;
//     const weights =
//       measured && measured.weights.length === count
//         ? measured.weights
//         : projects.map((p) => Math.max(88, p.mobileTabW - MOBILE_TAB_EXTRA));

//     const tabGeoms = computeTabGeometries(
//       containerWidth,
//       weights,
//       desktop,
//       rOut + rC + 2,
//     );
//     const useShape = supportsClipPathShape();

//     return projects.map((project, i) => {
//       const tab = tabGeoms[i];
//       const cardW = measured?.cardSizes[i]?.w ?? containerWidth;
//       const cardH = measured?.cardSizes[i]?.h ?? viewport.h;
//       const tf = computeFolderTransform({
//         index: i,
//         count,
//         activeIndex,
//         hoveredIndex,
//         viewportHeight: viewport.h,
//         desktop,
//         introStarted,
//         heroBottom,
//         tabHeightOverride: slopes.h,
//       });
//       const prevTf = computeFolderTransform({
//         index: i,
//         count,
//         activeIndex: prevActiveIndex,
//         hoveredIndex: null,
//         viewportHeight: viewport.h,
//         desktop,
//         introStarted: true,
//         heroBottom,
//         tabHeightOverride: slopes.h,
//       });

//       let clipOuter: string | undefined;
//       let clipInner: string | undefined;
//       if (!useShape) {
//         clipOuter = `path("${buildTabClipPath({
//           cardWidth: cardW,
//           cardHeight: cardH,
//           tabLeft: tab.left,
//           tabWidth: tab.width,
//           slopes,
//           inset: 0,
//           rOut,
//           rC,
//           rTop,
//         })}")`;
//         clipInner = `path("${buildTabClipPath({
//           cardWidth: cardW,
//           cardHeight: cardH,
//           tabLeft: tab.left,
//           tabWidth: tab.width,
//           slopes,
//           inset: 1,
//           rOut,
//           rC,
//           rTop,
//         })}")`;
//       }

//       return {
//         project,
//         tab,
//         tf,
//         prevY: prevTf.y,
//         desktop,
//         clipOuter,
//         clipInner,
//       };
//     });
//   }, [
//     viewport,
//     measured,
//     slopes,
//     activeIndex,
//     prevActiveIndex,
//     hoveredIndex,
//     introStarted,
//     heroBottom,
//     count,
//     projects,
//   ]);

//   return (
//     <>
//       <LayoutGroup id="folder-cabinet">
//         <main
//           ref={cabinetRef}
//           className={`cabinet-layer${!isOpen ? " is-home" : " is-focused"}`}
//           aria-label="Selected work"
//           style={
//             {
//               "--gallery-count": count,
//               "--gallery-front": activeIndex ?? -1,
//               "--gt-uxl": String(slopes.uxl),
//               "--gt-uyl": String(slopes.uyl),
//               "--gt-uxr": String(slopes.uxr),
//               "--gt-uyr": String(slopes.uyr),
//             } as React.CSSProperties
//           }
//         >
//           {projects.map((project, i) => (
//             <FolderSheet
//               key={project.id}
//               project={project}
//               index={i}
//               count={count}
//               metric={layoutMetrics?.[i] ?? null}
//               viewportHeight={viewport?.h ?? 900}
//               activeIndex={activeIndex}
//               hoveredIndex={hoveredIndex}
//               introStarted={introStarted}
//               booted={booted}
//               isResizing={isResizing}
//               reduceMotion={reduceMotion}
//               aboutOpen={aboutOpen}
//               aboutTransit={aboutTransit}
//               onOpenProject={onOpenProject}
//               onHoverProject={onHoverProject}
//               onRegisterSheet={registerSheet}
//               onRegisterLabel={registerLabel}
//               onRegisterTrack={registerTrack}
//               onTrackMouseDown={handleTrackMouseDown}
//               onTrackClickCapture={handleTrackClickCapture}
//             />
//           ))}
//         </main>
//       </LayoutGroup>

//       {/* External Circular Close Button */}
//       <AnimatePresence>
//         {isOpen && (
//           <motion.button
//             type="button"
//             onClick={onCloseProject}
//             className="terracotta-close-btn"
//             aria-label="Close project"
//             initial={{ opacity: 0, scale: 0.55, rotate: -90 }}
//             animate={{ opacity: 1, scale: 1, rotate: 0 }}
//             exit={{ opacity: 0, scale: 0.55, rotate: -90 }}
//             whileHover={{ scale: 1.08, rotate: 90 }}
//             whileTap={{ scale: 0.92 }}
//             transition={{ type: "spring", stiffness: 420, damping: 24 }}
//           >
//             <svg
//               width="16"
//               height="16"
//               viewBox="0 0 16 16"
//               fill="none"
//               stroke="currentColor"
//               strokeWidth="1.8"
//               strokeLinecap="round"
//               aria-hidden="true"
//             >
//               <path d="M3.5 3.5l9 9M12.5 3.5l-9 9" />
//             </svg>
//           </motion.button>
//         )}
//       </AnimatePresence>

//       {/* Desktop Keyboard Arrow Cluster */}
//       <AnimatePresence>
//         {isOpen && (
//           <motion.div
//             className="kbd-cluster"
//             aria-label="Keyboard navigation"
//             initial={{ opacity: 0, y: -8 }}
//             animate={{ opacity: 1, y: 0 }}
//             exit={{ opacity: 0, y: -8 }}
//             transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
//           >
//             <div className="kbd-row">
//               <motion.button
//                 type="button"
//                 onClick={() => onKeyClusterClick("ArrowUp")}
//                 className={`kbd-cap${flashedKey === "ArrowUp" ? " is-active" : ""}`}
//                 title="Previous project (↑)"
//                 aria-label="Previous project"
//                 animate={{ scale: flashedKey === "ArrowUp" ? 0.85 : 1 }}
//                 whileTap={{ scale: 0.85 }}
//                 transition={{ type: "spring", stiffness: 500, damping: 26 }}
//               >
//                 ↑
//               </motion.button>
//             </div>
//             <div className="kbd-row">
//               <motion.button
//                 type="button"
//                 onClick={() => onKeyClusterClick("ArrowLeft")}
//                 className={`kbd-cap${flashedKey === "ArrowLeft" ? " is-active" : ""}`}
//                 title="Previous slide (←)"
//                 aria-label="Previous slide"
//                 animate={{ scale: flashedKey === "ArrowLeft" ? 0.85 : 1 }}
//                 whileTap={{ scale: 0.85 }}
//                 transition={{ type: "spring", stiffness: 500, damping: 26 }}
//               >
//                 ←
//               </motion.button>
//               <motion.button
//                 type="button"
//                 onClick={() => onKeyClusterClick("ArrowDown")}
//                 className={`kbd-cap${flashedKey === "ArrowDown" ? " is-active" : ""}`}
//                 title="Next project (↓)"
//                 aria-label="Next project"
//                 animate={{ scale: flashedKey === "ArrowDown" ? 0.85 : 1 }}
//                 whileTap={{ scale: 0.85 }}
//                 transition={{ type: "spring", stiffness: 500, damping: 26 }}
//               >
//                 ↓
//               </motion.button>
//               <motion.button
//                 type="button"
//                 onClick={() => onKeyClusterClick("ArrowRight")}
//                 className={`kbd-cap${flashedKey === "ArrowRight" ? " is-active" : ""}`}
//                 title="Next slide (→)"
//                 aria-label="Next slide"
//                 animate={{ scale: flashedKey === "ArrowRight" ? 0.85 : 1 }}
//                 whileTap={{ scale: 0.85 }}
//                 transition={{ type: "spring", stiffness: 500, damping: 26 }}
//               >
//                 →
//               </motion.button>
//             </div>
//           </motion.div>
//         )}
//       </AnimatePresence>
//     </>
//   );
// });







"use client";

import {
  forwardRef,
  useCallback,
  useEffect,
  useImperativeHandle,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import {
  AnimatePresence,
  LayoutGroup,
  motion,
  useAnimate,
  useScroll,
  useSpring,
  stagger,
} from "framer-motion";
import type { PortfolioProject } from "@/data/portfolio";
import { usePortfolioContent } from "@/components/PortfolioContentContext";
import {
  DESKTOP_SLANT_L,
  DESKTOP_SLANT_R,
  DESKTOP_TAB_HEIGHT,
  LABEL_PAD,
  MOBILE_SLANT_L,
  MOBILE_SLANT_R,
  MOBILE_TAB_EXTRA,
  MOBILE_TAB_HEIGHT,
  TAB_RADII,
  buildTabClipPath,
  computeFolderTransform,
  computeTabGeometries,
  computeTabSlopes,
  supportsClipPathShape,
  type FolderTransformResult,
  type TabGeometry,
  type TabSlopes,
} from "@/lib/folderGeometry";

export interface FolderCabinetHandle {
  stepGallery: (dir: -1 | 1) => void;
  resetScroll: (index: number) => void;
}

interface FolderCabinetProps {
  viewport: { w: number; h: number } | null;
  activeIndex: number | null;
  prevActiveIndex: number | null;
  hoveredIndex: number | null;
  introStarted: boolean;
  booted: boolean;
  isResizing: boolean;
  reduceMotion: boolean;
  aboutOpen: boolean;
  aboutTransit: boolean;
  flashedKey: string | null;
  heroBottom: number | null;
  onOpenProject: (index: number) => void;
  onCloseProject: () => void;
  onHoverProject: (index: number | null) => void;
  onKeyClusterClick: (
    key: "ArrowUp" | "ArrowDown" | "ArrowLeft" | "ArrowRight",
  ) => void;
}

function StatusBar({
  left = "9:41",
  right = "5G ▮▮▮",
  color,
}: {
  left?: string;
  right?: string;
  color?: string;
}) {
  return (
    <div
      className="mono"
      style={{
        display: "flex",
        justifyContent: "space-between",
        fontSize: "11px",
        color,
      }}
    >
      <span>{left}</span>
      <span>{right}</span>
    </div>
  );
}

function WalletConnectMark({
  width,
  height,
}: {
  width: number;
  height: number;
}) {
  return (
    <svg
      width={width}
      height={height}
      viewBox="0 0 24 16"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M5 5.5C8.8 1.8 15.2 1.8 19 5.5L19.6 6.1L17.4 8.3L16.8 7.7C14.1 5.1 9.9 5.1 7.2 7.7L6.6 8.3L4.4 6.1L5 5.5Z"
        fill="#fff"
      />
      <path
        d="M21 7.5L23 9.5L17.6 14.8C16.9 15.5 15.8 15.5 15.1 14.8L12 11.8L8.9 14.8C8.2 15.5 7.1 15.5 6.4 14.8L1 9.5L3 7.5L7.6 12L10.7 9C11.4 8.3 12.6 8.3 13.3 9L16.4 12L21 7.5Z"
        fill="#fff"
      />
    </svg>
  );
}

function ProjectSlides({ project }: { project: PortfolioProject }) {
  if (project.slides && project.slides.length > 0) {
    return (
      <>
        {project.slides.map((slide, idx) => (
          <div
            key={`${slide.url}-${idx}`}
            className={`gallery-frame ${slide.layout === "portrait" ? "frame-portrait" : "frame-wide"}`}
            style={{ "--i": idx } as React.CSSProperties}
          >
            <div
              className="frame-inner"
              style={{
                background: "#141519",
                position: "relative",
              }}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={slide.url}
                alt={slide.caption || project.name}
                draggable={false}
                style={{
                  width: "100%",
                  height: "100%",
                  objectFit: "cover",
                  display: "block",
                }}
              />
              {slide.caption && (
                <div
                  className="mono"
                  style={{
                    position: "absolute",
                    left: "12px",
                    bottom: "12px",
                    padding: "5px 10px",
                    borderRadius: "8px",
                    background: "rgba(18, 19, 24, 0.82)",
                    color: "#F2F0ED",
                    fontSize: "11px",
                    border: "1px solid rgba(255, 255, 255, 0.08)",
                  }}
                >
                  {slide.caption}
                </div>
              )}
            </div>
          </div>
        ))}
      </>
    );
  }

  if (project.id === "walletconnect") {
    return (
      <>
        <div
          className="gallery-frame frame-wide"
          style={{ "--i": 0 } as React.CSSProperties}
        >
          <div
            className="frame-inner"
            style={{
              background: "#111315",
              padding: "10px 12px 12px",
              gap: "8px",
            }}
          >
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                padding: "2px 6px",
                fontSize: "11px",
              }}
            >
              <div
                style={{ display: "flex", alignItems: "center", gap: "22px" }}
              >
                <span
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: "6px",
                    fontSize: "13px",
                    fontWeight: 600,
                    color: "#fff",
                  }}
                >
                  <WalletConnectMark width={20} height={13} /> WalletConnect
                </span>
                <div
                  style={{
                    display: "flex",
                    gap: "16px",
                    color: "#A1A5B0",
                    fontSize: "10px",
                    letterSpacing: "0.04em",
                  }}
                >
                  <span>PRODUCTS</span>
                  <span>PARTNERS</span>
                  <span>EXPLORE</span>
                </div>
              </div>
              <span
                style={{
                  padding: "4px 12px",
                  borderRadius: "64px",
                  border: "1px solid #4A4E57",
                  color: "#E5E7EB",
                  fontSize: "9.5px",
                  letterSpacing: "0.04em",
                }}
              >
                DASHBOARD
              </span>
            </div>

            <div
              style={{
                flex: 1,
                minHeight: 0,
                borderRadius: "16px",
                background: "#090A0C",
                position: "relative",
                overflow: "hidden",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                padding: "20px",
                textAlign: "center",
              }}
            >
              <svg
                viewBox="0 0 760 440"
                preserveAspectRatio="xMidYMid slice"
                style={{
                  position: "absolute",
                  inset: 0,
                  width: "100%",
                  height: "100%",
                  pointerEvents: "none",
                }}
                aria-hidden="true"
              >
                <defs>
                  <radialGradient id="wcCyan" cx="35%" cy="30%" r="65%">
                    <stop offset="0%" stopColor="#67F5FF" />
                    <stop offset="55%" stopColor="#0EA5E9" />
                    <stop offset="100%" stopColor="#1E1B4B" />
                  </radialGradient>
                  <radialGradient id="wcMagenta" cx="35%" cy="30%" r="65%">
                    <stop offset="0%" stopColor="#FF77E9" />
                    <stop offset="55%" stopColor="#A855F7" />
                    <stop offset="100%" stopColor="#2E1065" />
                  </radialGradient>
                  <radialGradient id="wcCoral" cx="35%" cy="30%" r="65%">
                    <stop offset="0%" stopColor="#FFD0B0" />
                    <stop offset="45%" stopColor="#FF5E3A" />
                    <stop offset="100%" stopColor="#7F1D1D" />
                  </radialGradient>
                  <radialGradient id="wcGreen" cx="35%" cy="30%" r="65%">
                    <stop offset="0%" stopColor="#86EFAC" />
                    <stop offset="50%" stopColor="#10B981" />
                    <stop offset="100%" stopColor="#064E3B" />
                  </radialGradient>
                  <linearGradient
                    id="wcRainbow"
                    x1="0%"
                    y1="0%"
                    x2="100%"
                    y2="100%"
                  >
                    <stop offset="0%" stopColor="#FF3B8D" />
                    <stop offset="35%" stopColor="#FFB800" />
                    <stop offset="70%" stopColor="#00F0FF" />
                    <stop offset="100%" stopColor="#7C3AED" />
                  </linearGradient>
                  <radialGradient id="wcMask" cx="50%" cy="52%" r="44%">
                    <stop offset="0%" stopColor="#090A0C" stopOpacity="0.96" />
                    <stop offset="72%" stopColor="#090A0C" stopOpacity="0.82" />
                    <stop offset="100%" stopColor="#090A0C" stopOpacity="0" />
                  </radialGradient>
                </defs>
                <polygon
                  points="10,120 85,78 155,120 85,165"
                  fill="url(#wcCoral)"
                />
                <polygon
                  points="10,120 85,165 85,235 10,190"
                  fill="#B91C1C"
                  opacity="0.85"
                />
                <rect
                  x="132"
                  y="42"
                  width="38"
                  height="120"
                  rx="19"
                  fill="url(#wcGreen)"
                />
                <polygon points="190,14 275,14 232,85" fill="url(#wcGreen)" />
                <polygon points="190,156 275,156 232,85" fill="url(#wcGreen)" />
                <ellipse
                  cx="295"
                  cy="52"
                  rx="68"
                  ry="42"
                  fill="url(#wcMagenta)"
                />
                <rect
                  x="425"
                  y="-10"
                  width="115"
                  height="95"
                  rx="22"
                  transform="rotate(-14 480 40)"
                  fill="url(#wcRainbow)"
                />
                <polygon
                  points="575,18 635,125 515,125"
                  fill="url(#wcCyan)"
                  opacity="0.88"
                />
                <circle cx="675" cy="90" r="64" fill="url(#wcMagenta)" />
                <circle cx="675" cy="90" r="24" fill="#090A0C" />
                <g transform="translate(110 230)">
                  <circle
                    r="54"
                    fill="none"
                    stroke="url(#wcMagenta)"
                    strokeWidth="14"
                  />
                  <ellipse
                    rx="54"
                    ry="22"
                    transform="rotate(45)"
                    fill="none"
                    stroke="url(#wcGreen)"
                    strokeWidth="11"
                  />
                  <ellipse
                    rx="54"
                    ry="22"
                    transform="rotate(-45)"
                    fill="none"
                    stroke="url(#wcCyan)"
                    strokeWidth="11"
                  />
                </g>
                <circle
                  cx="122"
                  cy="336"
                  r="46"
                  fill="url(#wcGreen)"
                  stroke="#F97316"
                  strokeWidth="6"
                />
                <polygon
                  points="-10,330 78,295 112,435 -10,435"
                  fill="url(#wcCyan)"
                />
                <circle cx="605" cy="225" r="54" fill="url(#wcCyan)" />
                <circle cx="712" cy="242" r="76" fill="url(#wcMagenta)" />
                <circle cx="430" cy="405" r="52" fill="url(#wcCoral)" />
                <polygon
                  points="505,345 568,440 442,440"
                  fill="url(#wcMagenta)"
                />
                <ellipse
                  cx="642"
                  cy="395"
                  rx="76"
                  ry="38"
                  fill="none"
                  stroke="url(#wcRainbow)"
                  strokeWidth="18"
                />
                <rect width="760" height="440" fill="url(#wcMask)" />
              </svg>

              <div
                style={{
                  position: "relative",
                  zIndex: 2,
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  gap: "10px",
                  maxWidth: "390px",
                }}
              >
                <WalletConnectMark width={46} height={30} />
                <h3
                  style={{
                    fontSize: "40px",
                    fontWeight: 600,
                    lineHeight: 0.98,
                    letterSpacing: "-0.04em",
                    color: "#fff",
                  }}
                >
                  Connecting
                  <br />
                  web3
                </h3>
                <p
                  style={{
                    fontSize: "11px",
                    lineHeight: 1.45,
                    color: "#A1A5B0",
                    maxWidth: "320px",
                  }}
                >
                  The communications protocol for web3, WalletConnect brings the
                  ecosystem together by enabling wallets and apps to securely
                  connect and interact.
                </p>
                <div
                  style={{
                    display: "flex",
                    gap: "8px",
                    marginTop: "4px",
                    flexWrap: "wrap",
                    justifyContent: "center",
                  }}
                >
                  <span
                    style={{
                      padding: "7px 14px",
                      borderRadius: "64px",
                      background: "#1A88F8",
                      color: "#fff",
                      fontSize: "10px",
                      fontWeight: 500,
                      letterSpacing: "0.03em",
                    }}
                  >
                    LEARN MORE ›
                  </span>
                  <span
                    style={{
                      padding: "7px 14px",
                      borderRadius: "64px",
                      background: "#F2F2F3",
                      color: "#0D0F10",
                      fontSize: "10px",
                      fontWeight: 500,
                      letterSpacing: "0.03em",
                    }}
                  >
                    EXPLORE WALLETS &amp; APPS ›
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div
          className="gallery-frame frame-synth"
          style={{ "--i": 1 } as React.CSSProperties}
        >
          <div
            className="frame-inner"
            style={{
              background: "#151719",
              padding: "22px",
              justifyContent: "space-between",
              gap: "8px",
              color: "#F2F2F3",
            }}
          >
            <h3
              style={{
                fontSize: "24px",
                fontWeight: 500,
                lineHeight: 1.14,
                letterSpacing: "-0.03em",
                maxWidth: "310px",
              }}
            >
              We make it easy for you to plug into web3.
            </h3>
            <svg
              viewBox="0 0 520 320"
              style={{ width: "100%", height: "auto", flex: 1, minHeight: 0 }}
              xmlns="http://www.w3.org/2000/svg"
              aria-hidden="true"
            >
              <defs>
                <linearGradient id="hwBody" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#4A4E54" />
                  <stop offset="100%" stopColor="#282B30" />
                </linearGradient>
                <linearGradient id="hwCable" x1="0" y1="0" x2="1" y2="0">
                  <stop offset="0%" stopColor="#38BDF8" />
                  <stop offset="50%" stopColor="#818CF8" />
                  <stop offset="100%" stopColor="#22D3EE" />
                </linearGradient>
                <radialGradient id="kG" cx="35%" cy="30%" r="65%">
                  <stop offset="0%" stopColor="#86EFAC" />
                  <stop offset="60%" stopColor="#22C55E" />
                  <stop offset="100%" stopColor="#14532D" />
                </radialGradient>
                <radialGradient id="kB" cx="35%" cy="30%" r="65%">
                  <stop offset="0%" stopColor="#93C5FD" />
                  <stop offset="60%" stopColor="#2563EB" />
                  <stop offset="100%" stopColor="#1E3A8A" />
                </radialGradient>
                <radialGradient id="kA" cx="35%" cy="30%" r="65%">
                  <stop offset="0%" stopColor="#FDE047" />
                  <stop offset="60%" stopColor="#F59E0B" />
                  <stop offset="100%" stopColor="#92400E" />
                </radialGradient>
              </defs>
              <path
                d="M 382 44 C 382 14, 412 10, 428 20"
                fill="none"
                stroke="url(#hwCable)"
                strokeWidth="5"
                strokeLinecap="round"
              />
              <path
                d="M 432 44 C 432 10, 480 4, 515 16"
                fill="none"
                stroke="url(#hwCable)"
                strokeWidth="5"
                strokeLinecap="round"
              />
              <path
                d="M 102 252 C 122 292, 165 305, 192 268 C 218 232, 245 200, 272 195"
                fill="none"
                stroke="url(#hwCable)"
                strokeWidth="6"
                strokeLinecap="round"
              />
              <rect
                x="16"
                y="42"
                width="198"
                height="232"
                rx="18"
                fill="url(#hwBody)"
                stroke="#5E636B"
                strokeWidth="1.5"
              />
              <rect
                x="30"
                y="56"
                width="170"
                height="122"
                rx="10"
                fill="#4B554D"
                stroke="#22252A"
                strokeWidth="3"
              />
              {Array.from({ length: 15 }, (_, i) => (
                <rect
                  key={i}
                  x={42 + i * 10}
                  y="64"
                  width="4"
                  height="12"
                  rx="1"
                  fill={i < 6 ? "#FACC15" : "#4ADE80"}
                />
              ))}
              <path
                d="M 42 86 C 55 135, 115 158, 184 166"
                fill="none"
                stroke="#38BDF8"
                strokeWidth="2.5"
                strokeLinecap="round"
              />
              <polyline
                points="42,158 64,152 80,156 96,134 114,142 134,104 148,118 164,96 174,126 184,114"
                fill="none"
                stroke="#4ADE80"
                strokeWidth="2.2"
                strokeLinejoin="round"
              />
              <circle
                cx="56"
                cy="206"
                r="19"
                fill="url(#kG)"
                stroke="#166534"
                strokeWidth="1.5"
              />
              <circle
                cx="115"
                cy="206"
                r="19"
                fill="url(#kB)"
                stroke="#1E3A8A"
                strokeWidth="1.5"
              />
              <circle
                cx="174"
                cy="206"
                r="19"
                fill="url(#kA)"
                stroke="#78350F"
                strokeWidth="1.5"
              />
              <circle
                cx="52"
                cy="250"
                r="11"
                fill="#181A1E"
                stroke="#717680"
                strokeWidth="2"
              />
              <circle
                cx="96"
                cy="250"
                r="11"
                fill="#181A1E"
                stroke="#38BDF8"
                strokeWidth="2"
              />
              <circle cx="96" cy="250" r="5" fill="#38BDF8" />
              <rect
                x="124"
                y="239"
                width="68"
                height="22"
                rx="8"
                fill="#5D5A82"
                stroke="#3A3854"
                strokeWidth="1.5"
              />
              <rect
                x="268"
                y="42"
                width="212"
                height="232"
                rx="18"
                fill="url(#hwBody)"
                stroke="#5E636B"
                strokeWidth="1.5"
              />
              <circle
                cx="302"
                cy="64"
                r="16"
                fill="url(#kB)"
                stroke="#1E3A8A"
                strokeWidth="1.5"
              />
              <circle
                cx="382"
                cy="64"
                r="10"
                fill="#181A1E"
                stroke="#38BDF8"
                strokeWidth="2"
              />
              <circle
                cx="432"
                cy="64"
                r="10"
                fill="#181A1E"
                stroke="#38BDF8"
                strokeWidth="2"
              />
              <rect
                x="282"
                y="88"
                width="184"
                height="44"
                rx="7"
                fill="#5E6A5E"
                stroke="#22252A"
                strokeWidth="2.5"
              />
              <rect
                x="418"
                y="93"
                width="40"
                height="10"
                rx="2"
                fill="#16A34A"
              />
              <text
                x="438"
                y="100.5"
                textAnchor="middle"
                fontFamily="monospace"
                fontSize="6.5"
                fill="#fff"
              >
                20 GWEI
              </text>
              <text
                x="374"
                y="122"
                textAnchor="middle"
                fontFamily="monospace"
                fontSize="20"
                fill="#E5F2E5"
                letterSpacing="1"
              >
                1.5439 ETH
              </text>
              <g
                transform="translate(284 144)"
                fill="#3A3E45"
                stroke="#22252A"
                strokeWidth="1.5"
              >
                <rect width="38" height="32" rx="7" />
                <rect x="46" width="38" height="32" rx="7" />
                <rect x="92" width="38" height="32" rx="7" />
                <rect x="138" width="40" height="32" rx="7" fill="#635F91" />
                <rect y="38" width="38" height="32" rx="7" />
                <rect x="46" y="38" width="38" height="32" rx="7" />
                <rect x="92" y="38" width="38" height="32" rx="7" />
                <rect
                  x="138"
                  y="38"
                  width="40"
                  height="32"
                  rx="7"
                  fill="#635F91"
                />
                <rect y="76" width="84" height="32" rx="7" />
                <rect x="92" y="76" width="38" height="32" rx="7" />
                <rect
                  x="138"
                  y="76"
                  width="40"
                  height="32"
                  rx="7"
                  fill="#635F91"
                />
              </g>
              <rect
                x="358"
                y="274"
                width="32"
                height="24"
                rx="5"
                fill="url(#hwCable)"
                stroke="#1E3A8A"
                strokeWidth="1.5"
              />
              <path
                d="M 374 298 L 374 320"
                stroke="url(#hwCable)"
                strokeWidth="6"
              />
            </svg>
          </div>
        </div>

        <div
          className="gallery-frame frame-portrait"
          style={{ "--i": 2 } as React.CSSProperties}
        >
          <div
            className="frame-inner"
            style={{
              background: "#181E27",
              padding: "20px",
              justifyContent: "space-between",
              color: "#F2F2F3",
            }}
          >
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                fontSize: "13px",
              }}
            >
              <span>Connect Wallet</span>
              <span style={{ color: "#3396FF" }}>QR</span>
            </div>
            <div
              style={{ display: "flex", flexDirection: "column", gap: "8px" }}
            >
              {[
                "MetaMask",
                "Rainbow",
                "Coinbase Wallet",
                "Trust Wallet",
                "All Wallets (500+)",
              ].map((w) => (
                <div
                  key={w}
                  style={{
                    padding: "12px 14px",
                    borderRadius: "12px",
                    background: "#11161D",
                    fontSize: "13px",
                    display: "flex",
                    justifyContent: "space-between",
                  }}
                >
                  <span>{w}</span>
                  <span style={{ color: "#858893" }}>→</span>
                </div>
              ))}
            </div>
            <span
              className="mono"
              style={{
                fontSize: "11px",
                color: "#858893",
                textAlign: "center",
              }}
            >
              Web3Modal · Web3Inbox
            </span>
          </div>
        </div>
      </>
    );
  }

  if (project.id === "squid") {
    const trendingRows = [
      ["MetaDAO", "10,000.00 META", "$11.54", "▲ 24.5%", "#EF4444", "#16A34A"],
      ["Virtual Protocol", "VIRTUAL", "$1.84", "▲ 8.2%", "#34D399", "#16A34A"],
      [
        "Hyperliquid",
        "2,308.45 HYPE",
        "$39.26",
        "▲ 9.27%",
        "#0D9488",
        "#16A34A",
      ],
      ["Omnipair", "11,500 OMFG", "$6.29", "▼ 3.29%", "#1E1B4B", "#EF4444"],
      ["Bitcoin", "BITCOIN", "$112,835", "▲ 0.99%", "#F97316", "#16A34A"],
    ] as const;

    return (
      <>
        <div
          className="gallery-frame frame-wide"
          style={{ "--i": 0 } as React.CSSProperties}
        >
          <div
            className="frame-inner"
            style={{
              background: "#E59BFF",
              padding: "16px",
              justifyContent: "space-between",
            }}
          >
            <svg
              viewBox="0 0 800 500"
              preserveAspectRatio="none"
              style={{
                position: "absolute",
                inset: 0,
                width: "100%",
                height: "100%",
                pointerEvents: "none",
              }}
              aria-hidden="true"
            >
              <path
                d="M-20 80 C60 120 120 340 60 520 L-20 520 Z"
                fill="#D4FF00"
                stroke="#111"
                strokeWidth="2"
              />
              <path
                d="M120 -20 C160 80 140 190 240 160 C310 140 270 -20 270 -20 Z"
                fill="#D4FF00"
                stroke="#111"
                strokeWidth="2"
              />
              <path
                d="M520 520 C490 360 550 220 590 120 C620 40 670 60 640 180 C610 300 660 440 640 520 Z"
                fill="#D4FF00"
                stroke="#111"
                strokeWidth="2"
              />
              <circle
                cx="720"
                cy="400"
                r="110"
                fill="#D4FF00"
                stroke="#111"
                strokeWidth="2"
              />
              <circle
                cx="725"
                cy="400"
                r="40"
                fill="#E59BFF"
                stroke="#111"
                strokeWidth="2"
              />
            </svg>
            <div
              style={{
                position: "relative",
                zIndex: 2,
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                gap: "10px",
              }}
            >
              <span
                style={{
                  padding: "5px 12px",
                  borderRadius: "64px",
                  background: "#F2F2F3",
                  color: "#0D0F10",
                  fontSize: "12px",
                }}
              >
                ● Squid ⌄
              </span>
              <span
                style={{
                  padding: "5px 14px",
                  borderRadius: "64px",
                  background: "#F2F2F3",
                  color: "#858893",
                  fontSize: "12px",
                  width: "200px",
                  display: "flex",
                  justifyContent: "space-between",
                }}
              >
                <span>Search</span>
                <span className="mono">/</span>
              </span>
              <span
                style={{
                  padding: "5px 12px",
                  borderRadius: "64px",
                  background: "#F2F2F3",
                  color: "#0D0F10",
                  fontSize: "12px",
                }}
              >
                ● hey.eth
              </span>
            </div>

            <div
              style={{
                position: "relative",
                zIndex: 2,
                width: "min(306px, 92%)",
                margin: "auto",
                background: "#fff",
                color: "#0D0F10",
                borderRadius: "16px",
                padding: "16px",
                display: "flex",
                flexDirection: "column",
                gap: "10px",
                boxShadow: "0 24px 50px -20px rgba(0,0,0,0.35)",
              }}
            >
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  borderBottom: "1px solid #ECECEF",
                  paddingBottom: "8px",
                  fontSize: "13px",
                }}
              >
                <div style={{ display: "flex", gap: "14px" }}>
                  <span
                    style={{
                      borderBottom: "2px solid #9B5DE5",
                      paddingBottom: "6px",
                      marginBottom: "-9px",
                    }}
                  >
                    Swap
                  </span>
                  <span style={{ color: "#858893" }}>Buy</span>
                  <span style={{ color: "#858893" }}>Send</span>
                </div>
                <span style={{ fontSize: "12px", color: "#858893" }}>⚙</span>
              </div>
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  fontSize: "11px",
                  color: "#858893",
                }}
              >
                <span>
                  Pay :{" "}
                  <strong style={{ color: "#0D0F10", fontWeight: 500 }}>
                    hey.eth ›
                  </strong>
                </span>
                <span
                  style={{
                    padding: "3px 10px",
                    borderRadius: "64px",
                    background: "#7C5CFA",
                    color: "#fff",
                  }}
                >
                  ETH ›
                </span>
              </div>
              <div className="tnum" style={{ fontSize: "24px" }}>
                0.2
              </div>
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  fontSize: "10px",
                  color: "#858893",
                  borderBottom: "1px solid #ECECEF",
                  paddingBottom: "8px",
                }}
              >
                <span>$753.17</span>
                <span>
                  Balance 3.54{" "}
                  <span
                    style={{
                      padding: "1px 6px",
                      borderRadius: "64px",
                      background: "#ECECEF",
                      color: "#0D0F10",
                    }}
                  >
                    Max
                  </span>
                </span>
              </div>
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  fontSize: "10px",
                  color: "#858893",
                }}
              >
                <span>Fee $1.43</span>
                <span style={{ color: "#16A34A" }}>Boost · 20s</span>
              </div>
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  fontSize: "11px",
                  color: "#858893",
                }}
              >
                <span>
                  Receive :{" "}
                  <strong style={{ color: "#0D0F10", fontWeight: 500 }}>
                    hey.eth ›
                  </strong>
                </span>
                <span
                  style={{
                    padding: "3px 10px",
                    borderRadius: "64px",
                    background: "#16A34A",
                    color: "#fff",
                  }}
                >
                  USDT ›
                </span>
              </div>
              <div className="tnum" style={{ fontSize: "24px" }}>
                753.2
              </div>
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  fontSize: "10px",
                  color: "#858893",
                }}
              >
                <span>$751.68 ▼0.3%</span>
                <span>Balance 2,493.12</span>
              </div>
              <div
                style={{
                  padding: "10px",
                  borderRadius: "64px",
                  background: "#C061F5",
                  color: "#fff",
                  textAlign: "center",
                  fontSize: "13px",
                }}
              >
                Swap
              </div>
            </div>
            <div
              style={{
                position: "relative",
                zIndex: 2,
                fontSize: "10px",
                color: "#0D0F10",
              }}
            >
              Terms · Privacy
            </div>
          </div>
        </div>

        <div
          className="gallery-frame frame-portrait"
          style={{ "--i": 1 } as React.CSSProperties}
        >
          <div
            className="frame-inner"
            style={{
              background:
                "linear-gradient(180deg,#C026D3 0%,#86198F 55%,#67E8F9 100%)",
              padding: "16px",
              justifyContent: "space-between",
              color: "#fff",
            }}
          >
            <StatusBar />
            <div style={{ textAlign: "center" }}>
              <div
                style={{
                  fontSize: "30px",
                  letterSpacing: "-0.04em",
                  fontWeight: 500,
                }}
              >
                Squid
              </div>
              <p style={{ fontSize: "12px", opacity: 0.92, marginTop: "4px" }}>
                Buy and swap any coin on any chain.
              </p>
            </div>
            <svg
              viewBox="0 0 200 180"
              style={{ width: "170px", height: "auto", margin: "0 auto" }}
              aria-hidden="true"
            >
              <defs>
                <radialGradient id="sqG" cx="38%" cy="32%" r="65%">
                  <stop offset="0%" stopColor="#EFFF7A" />
                  <stop offset="60%" stopColor="#D4FF00" />
                  <stop offset="100%" stopColor="#84CC16" />
                </radialGradient>
              </defs>
              <circle cx="115" cy="95" r="42" fill="url(#sqG)" />
              <circle cx="102" cy="86" r="6" fill="#0D0F10" />
              <circle cx="122" cy="86" r="6" fill="#0D0F10" />
              <circle cx="104" cy="84" r="2" fill="#fff" />
              <circle cx="124" cy="84" r="2" fill="#fff" />
              <ellipse cx="80" cy="128" rx="16" ry="10" fill="#CCFF00" />
              <ellipse cx="145" cy="128" rx="16" ry="10" fill="#CCFF00" />
              <circle
                cx="52"
                cy="116"
                r="14"
                fill="#1E293B"
                stroke="#D4FF00"
                strokeWidth="2"
              />
              <circle cx="62" cy="64" r="10" fill="#3396FF" />
            </svg>
            <div
              style={{
                padding: "12px",
                borderRadius: "64px",
                background: "#D4FF00",
                color: "#0D0F10",
                textAlign: "center",
                fontSize: "13px",
                fontWeight: 500,
              }}
            >
              Get started
            </div>
          </div>
        </div>

        <div
          className="gallery-frame frame-portrait"
          style={{ "--i": 2 } as React.CSSProperties}
        >
          <div
            className="frame-inner"
            style={{
              background: "#fff",
              color: "#111315",
              padding: "14px",
              justifyContent: "space-between",
              gap: "8px",
            }}
          >
            <StatusBar left="9:41" right="▮▮▮ 5G" />
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
              }}
            >
              <span style={{ fontSize: "15px", fontWeight: 500 }}>
                Exchange
              </span>
              <span
                style={{
                  width: "26px",
                  height: "26px",
                  borderRadius: "64px",
                  background: "#F3F4F6",
                  display: "inline-flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: "12px",
                }}
              >
                ⬡
              </span>
            </div>
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "baseline",
              }}
            >
              <span
                style={{
                  padding: "4px 10px",
                  borderRadius: "64px",
                  background: "#F3F4F6",
                  fontSize: "11px",
                  fontWeight: 500,
                }}
              >
                ETH ⌄
              </span>
              <span
                className="tnum"
                style={{ fontSize: "18px", fontWeight: 500 }}
              >
                $92,049<span style={{ color: "#9CA3AF" }}>.23</span>
              </span>
            </div>
            <div
              style={{
                position: "relative",
                height: "1px",
                background: "#ECECEF",
              }}
            >
              <span
                style={{
                  position: "absolute",
                  left: "50%",
                  top: "50%",
                  transform: "translate(-50%,-50%)",
                  width: "24px",
                  height: "24px",
                  borderRadius: "64px",
                  background: "#fff",
                  border: "1px solid #E5E7EB",
                  display: "inline-flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: "11px",
                }}
              >
                ↓
              </span>
            </div>
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "baseline",
              }}
            >
              <span
                style={{
                  padding: "4px 10px",
                  borderRadius: "64px",
                  background: "#F3F4F6",
                  fontSize: "11px",
                  fontWeight: 500,
                }}
              >
                USDC ⌄
              </span>
              <span
                className="tnum"
                style={{ fontSize: "18px", fontWeight: 500 }}
              >
                $33,528<span style={{ color: "#9CA3AF" }}>.24</span>
              </span>
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
              <div
                style={{
                  flex: 1,
                  height: "4px",
                  borderRadius: "64px",
                  background: "#E5E7EB",
                  position: "relative",
                }}
              >
                <div
                  style={{
                    width: "38%",
                    height: "100%",
                    borderRadius: "64px",
                    background: "#C061F5",
                  }}
                />
                <span
                  style={{
                    position: "absolute",
                    left: "38%",
                    top: "50%",
                    transform: "translate(-50%,-50%)",
                    width: "16px",
                    height: "12px",
                    borderRadius: "64px",
                    background: "#fff",
                    border: "1.5px solid #D1D5DB",
                  }}
                />
              </div>
              <span style={{ fontSize: "10px", color: "#9CA3AF" }}>Max</span>
            </div>
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(3,1fr)",
                gap: "6px",
              }}
            >
              {["1", "2", "3", "4", "5", "6", "7", "8", "9", ".", "0", "‹"].map(
                (k) => (
                  <div
                    key={k}
                    style={{
                      padding: "7px 0",
                      borderRadius: "64px",
                      background: "#F3F4F6",
                      textAlign: "center",
                      fontSize: "14px",
                      fontWeight: 500,
                    }}
                  >
                    {k}
                  </div>
                ),
              )}
            </div>
            <div
              style={{
                padding: "11px",
                borderRadius: "64px",
                background: "#C55BF5",
                color: "#fff",
                textAlign: "center",
                fontSize: "13px",
                fontWeight: 500,
              }}
            >
              Review
            </div>
            <div
              style={{
                display: "flex",
                justifyContent: "center",
                gap: "6px",
                fontSize: "10px",
                color: "#9CA3AF",
              }}
            >
              <span>0.1% price impact</span>
              <span style={{ color: "#A855F7" }}>View details ⌃</span>
            </div>
          </div>
        </div>

        <div
          className="gallery-frame frame-portrait"
          style={{ "--i": 3 } as React.CSSProperties}
        >
          <div
            className="frame-inner"
            style={{
              background: "#fff",
              color: "#111315",
              padding: "14px",
              justifyContent: "space-between",
              gap: "8px",
            }}
          >
            <StatusBar left="9:41" right="▮▮▮ 5G" />
            <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
              <span
                style={{
                  width: "26px",
                  height: "26px",
                  borderRadius: "64px",
                  background: "#F3F4F6",
                  display: "inline-flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: "12px",
                }}
              >
                =
              </span>
              <span
                style={{
                  flex: 1,
                  padding: "6px 10px",
                  borderRadius: "64px",
                  background: "#F3F4F6",
                  color: "#9CA3AF",
                  fontSize: "11px",
                }}
              >
                ⌕ Search
              </span>
            </div>
            <div>
              <div
                style={{
                  fontSize: "11px",
                  color: "#A855F7",
                  fontWeight: 500,
                  marginBottom: "6px",
                }}
              >
                ✦ Top gainers
              </div>
              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "repeat(3,1fr)",
                  gap: "6px",
                }}
              >
                {[
                  [
                    "#1",
                    "Pudgy Penguins",
                    "$0.0104",
                    "34%",
                    "#3B82F6",
                    "2,22 14,16 26,20 38,8 50,12 62,4",
                  ],
                  [
                    "#2",
                    "Collector Crypt",
                    "$0.54",
                    "24%",
                    "#111315",
                    "2,24 14,14 26,18 38,10 50,6 62,8",
                  ],
                  [
                    "#3",
                    "FWOG",
                    "$0.32",
                    "21%",
                    "#22C55E",
                    "2,20 14,12 26,16 38,9 50,11 62,6",
                  ],
                ].map(([rk, n, pr, pc, dot, pts]) => (
                  <div
                    key={rk}
                    style={{
                      padding: "6px",
                      borderRadius: "10px",
                      background: "#FAFAFB",
                      border: "1px solid #F0F1F4",
                    }}
                  >
                    <div
                      style={{
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "center",
                        marginBottom: "4px",
                      }}
                    >
                      <span
                        style={{
                          width: "16px",
                          height: "16px",
                          borderRadius: "64px",
                          background: dot,
                          color: "#fff",
                          fontSize: "8px",
                          display: "inline-flex",
                          alignItems: "center",
                          justifyContent: "center",
                        }}
                      >
                        {rk}
                      </span>
                      <span
                        style={{
                          fontSize: "9px",
                          color: "#16A34A",
                          fontWeight: 500,
                        }}
                      >
                        ▲{pc}
                      </span>
                    </div>
                    <svg
                      viewBox="0 0 64 26"
                      style={{
                        width: "100%",
                        height: "20px",
                        display: "block",
                      }}
                    >
                      <polyline
                        fill="none"
                        stroke="#16A34A"
                        strokeWidth="1.8"
                        points={pts}
                      />
                    </svg>
                    <div
                      style={{
                        fontSize: "8.5px",
                        fontWeight: 500,
                        whiteSpace: "nowrap",
                        overflow: "hidden",
                        textOverflow: "ellipsis",
                        marginTop: "2px",
                      }}
                    >
                      {n}
                    </div>
                    <div style={{ fontSize: "8px", color: "#9CA3AF" }}>
                      {pr}
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div
              style={{ display: "flex", flexDirection: "column", gap: "7px" }}
            >
              <div
                style={{ fontSize: "11px", color: "#A855F7", fontWeight: 500 }}
              >
                🔥 Trending
              </div>
              {trendingRows.map(([n, sub, price, ch, c, chc]) => (
                <div
                  key={n}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    fontSize: "10.5px",
                  }}
                >
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "7px",
                    }}
                  >
                    <span
                      style={{
                        width: "22px",
                        height: "22px",
                        borderRadius: "64px",
                        background: c,
                      }}
                    />
                    <div>
                      <div style={{ fontWeight: 500 }}>{n}</div>
                      <div style={{ fontSize: "8.5px", color: "#9CA3AF" }}>
                        {sub}
                      </div>
                    </div>
                  </div>
                  <div style={{ textAlign: "right" }}>
                    <div style={{ fontWeight: 500 }}>{price}</div>
                    <div style={{ fontSize: "8.5px", color: chc }}>{ch}</div>
                  </div>
                </div>
              ))}
            </div>
            <div
              style={{
                margin: "0 auto",
                padding: "6px 14px",
                borderRadius: "64px",
                background: "#F3F4F6",
                border: "1px solid #E5E7EB",
                display: "flex",
                gap: "16px",
                fontSize: "12px",
                color: "#4B5563",
              }}
            >
              <span style={{ color: "#111315" }}>⌕</span>
              <span>⊕</span>
              <span>⇄</span>
              <span>◷</span>
              <span>▭</span>
            </div>
          </div>
        </div>
      </>
    );
  }

  if (project.id === "metadrop") {
    return (
      <>
        <div
          className="gallery-frame frame-wide"
          style={{ "--i": 0 } as React.CSSProperties}
        >
          <div
            className="frame-inner"
            style={{
              background:
                "linear-gradient(135deg,#FF3B8D,#FFB800,#D7FA00,#00F0FF,#A855F7)",
              padding: "2px",
            }}
          >
            <div
              style={{
                flex: 1,
                borderRadius: "11px",
                background: "#111316",
                padding: "24px",
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
                color: "#F2F2F3",
              }}
            >
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                }}
              >
                <span className="mono" style={{ fontSize: "15px" }}>
                  ◢◢ METADROP
                </span>
                <div style={{ display: "flex", gap: "8px" }}>
                  <span className="tag-pill">COINS</span>
                  <span className="tag-pill">NFTS</span>
                </div>
              </div>
              <div>
                <p
                  style={{
                    fontSize: "32px",
                    lineHeight: 1.1,
                    letterSpacing: "-0.03em",
                    maxWidth: "440px",
                  }}
                >
                  Launch fair coins &amp; digital collections in minutes.
                </p>
                <p
                  style={{
                    fontSize: "14px",
                    color: "#858893",
                    marginTop: "10px",
                  }}
                >
                  Zero-code bonding curves, anti-bot launches, and instant
                  liquidity.
                </p>
              </div>
              <div style={{ display: "flex", gap: "10px" }}>
                <span
                  style={{
                    padding: "10px 20px",
                    borderRadius: "64px",
                    background: "#D7FA00",
                    color: "#0D0F10",
                    fontSize: "13px",
                  }}
                >
                  Launch a coin →
                </span>
                <span
                  style={{
                    padding: "10px 20px",
                    borderRadius: "64px",
                    background: "#25282E",
                    fontSize: "13px",
                  }}
                >
                  Explore drops
                </span>
              </div>
            </div>
          </div>
        </div>

        <div
          className="gallery-frame frame-wide"
          style={{ "--i": 1 } as React.CSSProperties}
        >
          <div
            className="frame-inner"
            style={{
              background: "#14171A",
              padding: "24px",
              justifyContent: "space-between",
              color: "#F2F2F3",
            }}
          >
            <div style={{ display: "flex", justifyContent: "space-between" }}>
              <span
                className="mono"
                style={{ fontSize: "12px", color: "#858893" }}
              >
                METADROP TERMINAL
              </span>
              <span
                style={{
                  padding: "3px 10px",
                  borderRadius: "64px",
                  background: "#D7FA00",
                  color: "#0D0F10",
                  fontSize: "11px",
                }}
              >
                LIVE
              </span>
            </div>
            <div
              style={{ display: "flex", flexDirection: "column", gap: "10px" }}
            >
              {[
                ["$KINETIC", "+142%", "48.2 ETH"],
                ["$MONO", "+64%", "19.4 ETH"],
                ["$ORBIT", "+38%", "12.1 ETH"],
              ].map(([t, pc, v]) => (
                <div
                  key={t}
                  className="mono"
                  style={{
                    padding: "14px 16px",
                    borderRadius: "12px",
                    background: "#1E2226",
                    display: "flex",
                    justifyContent: "space-between",
                    fontSize: "13px",
                  }}
                >
                  <span>{t}</span>
                  <span style={{ color: "#D7FA00" }}>{pc}</span>
                  <span style={{ color: "#858893" }}>{v}</span>
                </div>
              ))}
            </div>
            <div
              style={{
                padding: "12px",
                borderRadius: "64px",
                background: "#D7FA00",
                color: "#0D0F10",
                textAlign: "center",
                fontSize: "13px",
              }}
            >
              Buy $KINETIC
            </div>
          </div>
        </div>
      </>
    );
  }

  if (project.id === "zora") {
    return (
      <>
        <div
          className="gallery-frame frame-portrait"
          style={{ "--i": 0 } as React.CSSProperties}
        >
          <div
            className="frame-inner"
            style={{
              background:
                "linear-gradient(135deg,#18121E 0%,#2D202A 32%,#76E2F4 44%,#17151C 52%,#F9A8D4 72%,#38BDF8 100%)",
              color: "#F2F2F3",
              padding: "16px",
              justifyContent: "space-between",
            }}
          >
            <StatusBar />
            <div
              style={{
                margin: "auto 0",
                padding: "18px",
                borderRadius: "16px",
                background: "rgba(13,15,16,0.72)",
                border: "1px solid rgba(255,255,255,0.16)",
              }}
            >
              <p
                style={{
                  fontSize: "22px",
                  lineHeight: 1.1,
                  letterSpacing: "-0.03em",
                }}
              >
                Collect onchain culture.
              </p>
              <p
                style={{ fontSize: "12px", color: "#D4D4D8", marginTop: "6px" }}
              >
                Discover, mint, and trade daily editions.
              </p>
            </div>
            <div
              style={{
                padding: "11px",
                borderRadius: "64px",
                background: "#F2F2F3",
                color: "#0D0F10",
                textAlign: "center",
                fontSize: "12px",
                fontWeight: 500,
              }}
            >
              Get started
            </div>
          </div>
        </div>

        <div
          className="gallery-frame frame-portrait"
          style={{ "--i": 1 } as React.CSSProperties}
        >
          <div
            className="frame-inner"
            style={{
              background: "#FFFFFF",
              color: "#0D0F10",
              padding: "16px",
              justifyContent: "space-between",
            }}
          >
            <StatusBar />
            <div
              style={{
                padding: "8px 12px",
                borderRadius: "64px",
                background: "#F3F4F6",
                border: "1px solid #E5E7EB",
                color: "#858893",
                fontSize: "12px",
              }}
            >
              ⌕ Search
            </div>
            <div
              style={{
                height: "164px",
                borderRadius: "16px",
                background: "linear-gradient(135deg,#FCE7F3,#DDD6FE,#BAE6FD)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <div
                style={{
                  width: "76px",
                  height: "76px",
                  borderRadius: "64px",
                  background:
                    "radial-gradient(circle at 30% 30%,#F472B6,#7C3AED 70%,#1E1B4B)",
                }}
              />
            </div>
            <div>
              <p style={{ fontSize: "18px", letterSpacing: "-0.02em" }}>
                Explore Feed
              </p>
              <p
                style={{ fontSize: "12px", color: "#858893", marginTop: "4px" }}
              >
                Curated daily editions
              </p>
            </div>
            <div
              style={{
                padding: "11px",
                borderRadius: "64px",
                background: "#0D0F10",
                color: "#fff",
                textAlign: "center",
                fontSize: "12px",
              }}
            >
              Mint edition
            </div>
          </div>
        </div>

        {[
          [
            "Collectible",
            "#FFFFFF",
            "#384270",
            "0.000777 ETH · Open Edition",
            2,
          ],
          [
            "Creator Profile",
            "#14171A",
            "#D7FA00",
            "142 Collected · 18 Created",
            3,
          ],
        ].map(([title, bg, orb, sub, idx]) => {
          const lt = bg === "#FFFFFF";
          const ink = lt ? "#0D0F10" : "#F2F2F3";
          return (
            <div
              key={String(title)}
              className="gallery-frame frame-portrait"
              style={{ "--i": idx } as React.CSSProperties}
            >
              <div
                className="frame-inner"
                style={{
                  background: String(bg),
                  color: ink,
                  padding: "16px",
                  justifyContent: "space-between",
                }}
              >
                <StatusBar />
                <div
                  style={{
                    height: "170px",
                    borderRadius: "16px",
                    background: lt ? "#F3F4F6" : "#1E2126",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <div
                    style={{
                      width: "82px",
                      height: "82px",
                      borderRadius: "64px",
                      background: String(orb),
                    }}
                  />
                </div>
                <div>
                  <p style={{ fontSize: "18px", letterSpacing: "-0.02em" }}>
                    {title}
                  </p>
                  <p
                    style={{
                      fontSize: "12px",
                      color: "#858893",
                      marginTop: "4px",
                    }}
                  >
                    {sub}
                  </p>
                </div>
                <div
                  style={{
                    padding: "11px",
                    borderRadius: "64px",
                    background: ink,
                    color: String(bg),
                    textAlign: "center",
                    fontSize: "12px",
                  }}
                >
                  Collect
                </div>
              </div>
            </div>
          );
        })}
      </>
    );
  }

  if (project.id === "status") {
    return (
      <>
        {[
          [
            "Status Chats",
            "#F2F2F3",
            "#4360DF",
            "End-to-end encrypted messaging",
          ],
          ["Status Wallet", "#F2F2F3", "#0D0F10", "Multi-asset Keycard vault"],
          ["Private Chat", "#15181C", "#4360DF", "Zero-metadata Waku relay"],
          ["Communities", "#15181C", "#B49BFF", "Token-gated governance"],
        ].map(([title, bg, accent, sub], idx) => {
          const lt = bg === "#F2F2F3";
          const ink = lt ? "#0D0F10" : "#F2F2F3";
          return (
            <div
              key={title}
              className="gallery-frame frame-portrait"
              style={{ "--i": idx } as React.CSSProperties}
            >
              <div
                className="frame-inner"
                style={{
                  background: bg,
                  color: ink,
                  padding: "16px",
                  justifyContent: "space-between",
                }}
              >
                <StatusBar />
                <div
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    gap: "10px",
                  }}
                >
                  <span
                    style={{
                      padding: "5px 12px",
                      borderRadius: "64px",
                      background: accent,
                      color: "#F2F2F3",
                      fontSize: "12px",
                      width: "fit-content",
                    }}
                  >
                    {title}
                  </span>
                  <div
                    style={{
                      padding: "12px",
                      borderRadius: "12px",
                      background: lt ? "#E5E7EB" : "#23272E",
                      fontSize: "12px",
                    }}
                  >
                    {sub}
                  </div>
                  <div
                    style={{
                      padding: "12px",
                      borderRadius: "12px",
                      background: accent,
                      color: "#F2F2F3",
                      fontSize: "12px",
                      alignSelf: "flex-end",
                    }}
                  >
                    Verified onchain ✓
                  </div>
                </div>
                <span
                  className="mono"
                  style={{ fontSize: "11px", color: "#858893" }}
                >
                  Status Mobile
                </span>
              </div>
            </div>
          );
        })}
      </>
    );
  }

  if (project.id === "opera") {
    return (
      <>
        <div
          className="gallery-frame frame-wide"
          style={{ "--i": 0 } as React.CSSProperties}
        >
          <div
            className="frame-inner"
            style={{
              background: "#181B1F",
              border: "1px solid #353940",
              color: "#F2F2F3",
            }}
          >
            <div
              style={{
                height: "34px",
                background: "#23272C",
                padding: "0 14px",
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
              }}
            >
              <div style={{ display: "flex", gap: "6px" }}>
                <span
                  style={{
                    width: "9px",
                    height: "9px",
                    borderRadius: "64px",
                    background: "#FF5F56",
                  }}
                />
                <span
                  style={{
                    width: "9px",
                    height: "9px",
                    borderRadius: "64px",
                    background: "#FFBD2E",
                  }}
                />
                <span
                  style={{
                    width: "9px",
                    height: "9px",
                    borderRadius: "64px",
                    background: "#27C93F",
                  }}
                />
              </div>
              <span
                className="mono"
                style={{ fontSize: "11px", color: "#858893" }}
              >
                opera://reborn-macos
              </span>
              <span style={{ width: "30px" }} />
            </div>
            <div style={{ flex: 1, display: "flex" }}>
              <div
                style={{
                  width: "46px",
                  background: "#121417",
                  borderRight: "1px solid #2A2E34",
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  paddingTop: "14px",
                  gap: "12px",
                }}
              >
                <span
                  style={{
                    width: "16px",
                    height: "16px",
                    borderRadius: "64px",
                    border: "2.5px solid #FF1B2D",
                  }}
                />
                <span
                  style={{
                    width: "14px",
                    height: "14px",
                    borderRadius: "4px",
                    background: "#383A42",
                  }}
                />
                <span
                  style={{
                    width: "14px",
                    height: "14px",
                    borderRadius: "4px",
                    background: "#383A42",
                  }}
                />
              </div>
              <div
                style={{
                  flex: 1,
                  padding: "22px",
                  display: "grid",
                  gridTemplateColumns: "repeat(3,1fr)",
                  gap: "12px",
                  alignContent: "center",
                }}
              >
                {[
                  "Speed Dial",
                  "WhatsApp",
                  "Messenger",
                  "Telegram",
                  "News",
                  "Bookmarks",
                ].map((t) => (
                  <div
                    key={t}
                    style={{
                      padding: "18px 14px",
                      borderRadius: "12px",
                      background: "#25262D",
                      border: "1px solid #383A42",
                      fontSize: "13px",
                    }}
                  >
                    {t}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div
          className="gallery-frame frame-portrait"
          style={{ "--i": 1 } as React.CSSProperties}
        >
          <div
            className="frame-inner"
            style={{
              background: "#14171A",
              padding: "22px",
              justifyContent: "space-between",
              color: "#F2F2F3",
            }}
          >
            <span
              style={{
                fontSize: "24px",
                fontStyle: "italic",
                color: "#FF1B2D",
              }}
            >
              Opera
            </span>
            <p style={{ fontSize: "16px", lineHeight: 1.4 }}>
              Integrated sidebar messengers &amp; dark-mode macOS chrome
              designed from the ground up.
            </p>
            <span
              className="mono"
              style={{ fontSize: "11px", color: "#858893" }}
            >
              CODENAME “REBORN”
            </span>
          </div>
        </div>
      </>
    );
  }

  // Generic showcase card for projects added in the admin without custom image slides
  return (
    <div
      className="gallery-frame frame-wide"
      style={{ "--i": 0 } as React.CSSProperties}
    >
      <div
        className="frame-inner"
        style={{
          background: project.bg,
          border: `1px solid ${project.bd}`,
          padding: "28px",
          justifyContent: "space-between",
          color: "#F2F0ED",
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <span className="mono" style={{ fontSize: "12px", color: "#A1A0A0" }}>
            {project.position}
          </span>
          <span className="mono" style={{ fontSize: "12px", color: "#A1A0A0" }}>
            {project.time}
          </span>
        </div>
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "12px",
            maxWidth: "520px",
          }}
        >
          <h3
            style={{
              fontSize: "clamp(28px, 3.2vw, 42px)",
              fontWeight: 600,
              letterSpacing: "-0.03em",
              fontStyle: project.italic ? "italic" : "normal",
            }}
          >
            {project.name}
          </h3>
          <p style={{ fontSize: "14px", lineHeight: 1.5, color: "#C4C2BF" }}>
            {project.scope}
          </p>
        </div>
        <div style={{ display: "flex", gap: "8px", flexWrap: "wrap" }}>
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="mono"
              style={{
                padding: "4px 10px",
                borderRadius: "64px",
                border: `1px solid ${project.bd}`,
                fontSize: "11px",
                color: "#C4C2BF",
              }}
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

interface FolderLayoutMetric {
  project: PortfolioProject;
  tab: TabGeometry;
  tf: FolderTransformResult;
  prevY: number;
  desktop: boolean;
  clipOuter?: string;
  clipInner?: string;
}

interface MeasuredFolderGeometry {
  weights: number[];
  containerWidth: number;
  tabH: number;
  sl: number;
  sr: number;
  rOut: number;
  rC: number;
  rTop: number;
  cardSizes: Array<{ w: number; h: number }>;
}

function readCssNum(
  styles: CSSStyleDeclaration,
  name: string,
  fallback: number,
): number {
  const value = Number.parseFloat(styles.getPropertyValue(name));
  return Number.isNaN(value) ? fallback : value;
}

function measureLabelWidth(el: HTMLSpanElement | null): number | null {
  if (!el) return null;
  if (el.firstChild) {
    const range = document.createRange();
    range.selectNodeContents(el);
    const width = range.getBoundingClientRect().width;
    if (width > 0) return width;
  }
  const rectWidth = el.getBoundingClientRect().width;
  return rectWidth > 0 ? rectWidth : null;
}

interface FolderSheetProps {
  project: PortfolioProject;
  index: number;
  count: number;
  metric: FolderLayoutMetric | null;
  viewportHeight: number;
  tabHeight: number;
  activeIndex: number | null;
  hoveredIndex: number | null;
  introStarted: boolean;
  booted: boolean;
  isResizing: boolean;
  reduceMotion: boolean;
  aboutOpen: boolean;
  aboutTransit: boolean;
  onOpenProject: (index: number) => void;
  onHoverProject: (index: number | null) => void;
  onRegisterSheet: (index: number, el: HTMLElement | null) => void;
  onRegisterLabel: (index: number, el: HTMLSpanElement | null) => void;
  onRegisterTrack: (index: number, el: HTMLDivElement | null) => void;
  onTrackMouseDown: (
    index: number,
    e: React.MouseEvent<HTMLDivElement>,
  ) => void;
  onTrackClickCapture: (e: React.MouseEvent<HTMLDivElement>) => void;
}

function FolderSheet({
  project,
  index,
  count,
  metric: m,
  viewportHeight,
  tabHeight,
  activeIndex,
  hoveredIndex,
  introStarted,
  booted,
  isResizing,
  reduceMotion,
  aboutOpen,
  aboutTransit,
  onOpenProject,
  onHoverProject,
  onRegisterSheet,
  onRegisterLabel,
  onRegisterTrack,
  onTrackMouseDown,
  onTrackClickCapture,
}: FolderSheetProps) {
  const localTrackRef = useRef<HTMLDivElement | null>(null);
  const [scopeRef, animateFrames] = useAnimate<HTMLDivElement>();
  const isActive = activeIndex === index;
  const isOpen = activeIndex !== null;
  const isFront = isOpen && activeIndex !== null && index < activeIndex;
  const isBack = isOpen && activeIndex !== null && index > activeIndex;
  const isHovered = hoveredIndex === index && !isActive;

  const { scrollXProgress } = useScroll({ container: localTrackRef });
  const smoothScrollProgress = useSpring(scrollXProgress, {
    stiffness: 280,
    damping: 32,
    restDelta: 0.001,
  });

  const setSheetRef = useCallback(
    (el: HTMLElement | null) => {
      onRegisterSheet(index, el);
    },
    [index, onRegisterSheet],
  );

  const setLabelRef = useCallback(
    (el: HTMLSpanElement | null) => {
      onRegisterLabel(index, el);
    },
    [index, onRegisterLabel],
  );

  const setTrackRef = useCallback(
    (el: HTMLDivElement | null) => {
      localTrackRef.current = el;
      onRegisterTrack(index, el);
    },
    [index, onRegisterTrack],
  );

  // Staggered spring-like frame entrance when this folder opens
  useEffect(() => {
    if (!scopeRef.current) return;
    if (isActive && !reduceMotion) {
      animateFrames(
        ".gallery-frame",
        { opacity: [0, 1], x: [26, 0], scale: [0.975, 1] },
        {
          duration: 0.48,
          delay: stagger(0.05, { startDelay: 0.12 }),
          ease: [0.22, 1, 0.36, 1],
        },
      );
    } else {
      animateFrames(
        ".gallery-frame",
        { opacity: 1, x: 0, scale: 1 },
        { duration: 0 },
      );
    }
  }, [isActive, reduceMotion, animateFrames, scopeRef]);

  const hoveredTop = Boolean(
    m &&
    isOpen &&
    m.desktop &&
    activeIndex !== null &&
    index < activeIndex &&
    isHovered,
  );

  const fillColor = isActive ? "#2B2C33" : project.bg;
  const strokeColor = isActive
    ? "#666875"
    : hoveredTop || isHovered
      ? "#737583"
      : project.bd;

  // Compute physical target position + neighbor-parting ripple in closed stack
  const isHiddenInHome = m ? m.tf.isHiddenInHome && !(m.desktop && aboutOpen) : false;
  const mobileAbout = Boolean(m && !m.desktop && aboutOpen);
  const desktopAbout = Boolean(m && m.desktop && aboutOpen);
  const targetY = m
    ? desktopAbout
      ? viewportHeight - tabHeight
      : introStarted && !mobileAbout
        ? m.tf.y
        : viewportHeight + 80
    : 1200;
  const targetTilt = m ? (mobileAbout || desktopAbout ? 0 : m.tf.tilt) : -15;

  let delay = 0;
  if (m && !reduceMotion && !isResizing && introStarted) {
    if (!booted) {
      delay = (250 + index * 90) / 1000;
    } else if (hoveredIndex === null) {
      const goingUp = m.tf.y < m.prevY;
      delay = (goingUp ? index : count - 1 - index) * 0.028;
    }
  }

  const sheetTransition =
    !m || !introStarted || isResizing || reduceMotion
      ? { duration: 0 }
      : (aboutOpen || aboutTransit)
        ? {
            duration: 0.65,
            ease: [0.22, 1, 0.36, 1] as const,
            // open: bottom card leaves first; close: top card returns first
            delay: aboutOpen ? (count - 1 - index) * 0.025 : index * 0.025,
          }
      : hoveredIndex !== null && !isOpen
        ? {
            type: "spring" as const,
            stiffness: 340,
            damping: 28,
            mass: 0.78,
            delay: 0,
          }
        : !booted
          ? {
              type: "spring" as const,
              stiffness: 220,
              damping: 25,
              mass: 0.9,
              delay,
            }
          : {
              type: "spring" as const,
              stiffness: 260,
              damping: 27,
              mass: 0.85,
              delay,
            };

  const opacityTransition =
    !m || !introStarted || isResizing || reduceMotion
      ? { duration: 0 }
      : {
          duration: 0.24,
          ease: [0.22, 1, 0.36, 1] as const,
          delay: isHiddenInHome ? 0 : delay,
        };

  return (
    <motion.section
      ref={setSheetRef}
      className={`folder-sheet${isActive ? " is-active" : ""}${isFront ? " is-front" : ""}${
        isBack ? " is-back" : ""
      }${isHovered ? " is-hovered" : ""}`}
      aria-current={isActive ? "true" : "false"}
      aria-hidden={isHiddenInHome ? "true" : undefined}
      style={
        {
          zIndex: (index + 1) * 10,
          transformPerspective: m?.tf.perspective ?? 1200,
          visibility: m ? "visible" : "hidden",
          pointerEvents: isHiddenInHome || mobileAbout ? "none" : undefined,
          "--i": index,
          "--gt-l": m ? `${m.tab.left}px` : "48px",
          "--gt-w": m ? `${m.tab.width}px` : "140px",
          "--gt-body": m ? `${m.tf.bodyHeight}px` : "600px",
          "--card-fill": fillColor,
          "--card-edge": strokeColor,
          ...(m?.clipOuter
            ? { "--clip-outer": m.clipOuter, "--clip-inner": m.clipInner }
            : {}),
        } as React.CSSProperties
      }
      initial={false}
      animate={{
        y: targetY,
        rotateX: targetTilt,
        opacity: isHiddenInHome ? 0 : 1,
      }}
      transition={{
        ...sheetTransition,
        opacity: opacityTransition,
      }}
    >
      <div className="folder-tab">
        <motion.button
          type="button"
          tabIndex={isActive || isHiddenInHome ? -1 : 0}
          style={isHiddenInHome || mobileAbout ? { pointerEvents: "none" } : undefined}
          onClick={() => {
            if (!isActive && !isHiddenInHome) onOpenProject(index);
          }}
          onMouseEnter={() => {
            if (!isActive && !isHiddenInHome && !aboutTransit) onHoverProject(index);
          }}
          onMouseLeave={() => {
            if (hoveredIndex === index) onHoverProject(null);
          }}
          onBlur={() => {
            if (hoveredIndex === index) onHoverProject(null);
          }}
          whileTap={!isActive && !isHiddenInHome ? { scale: 0.985 } : undefined}
          className={`folder-tab-hit${project.italic ? " is-italic" : ""}`}
          aria-label={`Open ${project.name} case study`}
          aria-expanded={isActive}
        >
          <span ref={setLabelRef} className="folder-tab-name">
            {project.name}
          </span>
          {isActive && (
            <motion.span
              layoutId="activeFolderUnderline"
              className="folder-tab-underline"
              transition={{ type: "spring", stiffness: 420, damping: 32 }}
            />
          )}
        </motion.button>
      </div>

      <div
        ref={scopeRef}
        className="folder-body"
        style={isHiddenInHome ? { pointerEvents: "none" } : undefined}
        onClick={() => {
          if (activeIndex === null && !isHiddenInHome) onOpenProject(index);
        }}
      >
        <div
          ref={setTrackRef}
          className="gallery-track"
          onMouseDown={(e) => onTrackMouseDown(index, e)}
          onClickCapture={onTrackClickCapture}
        >
          <ProjectSlides project={project} />

          {/* Structured Project Info Card */}
          <div
            className="gallery-frame frame-info"
            style={{ "--i": 4 } as React.CSSProperties}
          >
            <div className="work-scope">
              <h3>Scope</h3>
              <p>{project.scope}</p>
            </div>

            <div
              className="work-tags"
              aria-label={`${project.name} disciplines`}
            >
              {project.tags.map((tag) => (
                <span key={tag} className="tag-pill">
                  {tag}
                </span>
              ))}
            </div>

            <div className="work-pills">
              <div className="pill-row">
                <h3>Position</h3>
                <h3>{project.position}</h3>
              </div>
              <div className="pill-row">
                <h3>Time</h3>
                <h3 className="time mono">{project.time}</h3>
              </div>
              {project.collaborators.length > 0 && (
                <div className="pill-row">
                  <h3>With</h3>
                  <div className="friends">
                    {project.collaborators.map((friend) => (
                      <motion.a
                        key={friend.label}
                        className="friend"
                        href={friend.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        title={friend.label}
                        aria-label={friend.label}
                        whileHover={{ y: -4, scale: 1.08 }}
                        whileTap={{ scale: 0.94 }}
                        transition={{
                          type: "spring",
                          stiffness: 420,
                          damping: 24,
                        }}
                      >
                        {friend.label
                          .replace(/^[^A-Za-z0-9]+/, "")
                          .charAt(0)
                          .toUpperCase()}
                      </motion.a>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <div className="work-links">
              {project.links.map((link, n) => (
                <motion.a
                  key={link.label}
                  className={`link${n === 0 ? " primary" : ""}`}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ y: -1 }}
                  whileTap={{ scale: 0.97 }}
                  transition={{ type: "spring", stiffness: 420, damping: 26 }}
                >
                  <h3>{link.label}</h3>
                  <span aria-hidden="true">↗</span>
                </motion.a>
              ))}
            </div>
          </div>
        </div>

        <AnimatePresence>
          {isActive && (
            <motion.div
              className="gallery-progress-track"
              initial={{ opacity: 0, scaleX: 0.9 }}
              animate={{ opacity: 1, scaleX: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3, delay: 0.18 }}
              aria-hidden="true"
            >
              <motion.div
                className="gallery-progress-fill"
                style={{ scaleX: smoothScrollProgress }}
              />
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.section>
  );
}

export const FolderCabinet = forwardRef<
  FolderCabinetHandle,
  FolderCabinetProps
>(function FolderCabinet(
  {
    viewport,
    activeIndex,
    prevActiveIndex,
    hoveredIndex,
    introStarted,
    booted,
    isResizing,
    reduceMotion,
    flashedKey,
    aboutOpen,
    aboutTransit,
    heroBottom,
    onOpenProject,
    onCloseProject,
    onHoverProject,
    onKeyClusterClick,
  },
  ref,
) {
  const { projects } = usePortfolioContent();
  const cabinetRef = useRef<HTMLElement | null>(null);
  const sheetRefs = useRef<(HTMLElement | null)[]>([]);
  const labelRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const trackRefs = useRef<(HTMLDivElement | null)[]>([]);
  const [measured, setMeasured] = useState<MeasuredFolderGeometry | null>(null);
  const dragStateRef = useRef<{
    activeTrack: HTMLDivElement | null;
    startX: number;
    startScroll: number;
    moved: boolean;
  }>({ activeTrack: null, startX: 0, startScroll: 0, moved: false });
  const activeIndexRef = useRef(activeIndex);

  useEffect(() => {
    activeIndexRef.current = activeIndex;
  }, [activeIndex]);

  useImperativeHandle(ref, () => ({
    stepGallery(dir: -1 | 1) {
      const idx = activeIndexRef.current;
      if (idx === null) return;
      const track = trackRefs.current[idx];
      if (!track) return;
      track.scrollBy({
        left: dir * Math.max(300, track.clientWidth * 0.55),
        behavior: reduceMotion ? "auto" : "smooth",
      });
    },
    resetScroll(index: number) {
      const track = trackRefs.current[index];
      if (track) track.scrollTo({ left: 0 });
    },
  }));

  // Native wheel-to-horizontal-scroll & click-and-drag panning with clean cleanup
  useEffect(() => {
    const tracks = trackRefs.current;
    const wheelCleanups: Array<() => void> = [];

    tracks.forEach((track, i) => {
      if (!track) return;
      const onWheel = (e: WheelEvent) => {
        if (activeIndexRef.current !== i) return;
        if (Math.abs(e.deltaY) > Math.abs(e.deltaX)) {
          e.preventDefault();
          track.scrollLeft += e.deltaY;
        }
      };
      track.addEventListener("wheel", onWheel, { passive: false });
      wheelCleanups.push(() => track.removeEventListener("wheel", onWheel));
    });

    const onMouseMove = (e: MouseEvent) => {
      const drag = dragStateRef.current;
      if (!drag.activeTrack) return;
      drag.moved = true;
      drag.activeTrack.scrollLeft = drag.startScroll - (e.pageX - drag.startX);
    };

    const onMouseUp = () => {
      const drag = dragStateRef.current;
      if (!drag.activeTrack) return;
      drag.activeTrack.style.scrollSnapType = "";
      drag.activeTrack = null;
      window.setTimeout(() => {
        dragStateRef.current.moved = false;
      }, 0);
    };

    window.addEventListener("mousemove", onMouseMove);
    window.addEventListener("mouseup", onMouseUp);

    return () => {
      wheelCleanups.forEach((fn) => fn());
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("mouseup", onMouseUp);
    };
  }, [projects.length]);

  const isOpen = activeIndex !== null;
  const count = projects.length;

  const registerSheet = useCallback((index: number, el: HTMLElement | null) => {
    sheetRefs.current[index] = el;
  }, []);

  const registerLabel = useCallback(
    (index: number, el: HTMLSpanElement | null) => {
      labelRefs.current[index] = el;
    },
    [],
  );

  const registerTrack = useCallback(
    (index: number, el: HTMLDivElement | null) => {
      trackRefs.current[index] = el;
    },
    [],
  );

  const measureGeometry = useCallback(() => {
    const cabinetEl = cabinetRef.current;
    if (!cabinetEl || !viewport) return;

    const desktop = viewport.w > 768;
    const styles = getComputedStyle(cabinetEl);
    const tabH = readCssNum(
      styles,
      "--gallery-tab",
      desktop ? DESKTOP_TAB_HEIGHT : MOBILE_TAB_HEIGHT,
    );
    const sl = readCssNum(
      styles,
      "--gt-slant-l",
      desktop ? DESKTOP_SLANT_L : MOBILE_SLANT_L,
    );
    const sr = readCssNum(
      styles,
      "--gt-slant-r",
      desktop ? DESKTOP_SLANT_R : MOBILE_SLANT_R,
    );
    const rOut = readCssNum(styles, "--gt-r-out", TAB_RADII.rOut);
    const rC = readCssNum(styles, "--gt-r-c", TAB_RADII.rC);
    const rTop = readCssNum(styles, "--gt-r-top", TAB_RADII.rTop);
    const containerWidth = cabinetEl.clientWidth || viewport.w;

    const weights = projects.map((project, i) => {
      const labelW = measureLabelWidth(labelRefs.current[i]);
      return labelW !== null
        ? labelW + LABEL_PAD
        : Math.max(88, project.mobileTabW - MOBILE_TAB_EXTRA);
    });

    const cardSizes = projects.map((_, i) => {
      const sheet = sheetRefs.current[i];
      return {
        w: sheet?.offsetWidth || containerWidth,
        h: sheet?.offsetHeight || viewport.h,
      };
    });

    setMeasured((prev) => {
      if (
        prev &&
        prev.containerWidth === containerWidth &&
        prev.tabH === tabH &&
        prev.sl === sl &&
        prev.sr === sr &&
        prev.rOut === rOut &&
        prev.rC === rC &&
        prev.rTop === rTop &&
        prev.weights.length === weights.length &&
        prev.weights.every((w, i) => Math.abs(w - weights[i]) < 0.25) &&
        prev.cardSizes.length === cardSizes.length &&
        prev.cardSizes.every(
          (s, i) =>
            Math.abs(s.w - cardSizes[i].w) < 0.5 &&
            Math.abs(s.h - cardSizes[i].h) < 0.5,
        )
      ) {
        return prev;
      }
      return {
        weights,
        containerWidth,
        tabH,
        sl,
        sr,
        rOut,
        rC,
        rTop,
        cardSizes,
      };
    });
  }, [projects, viewport]);

  useLayoutEffect(() => {
    measureGeometry();
  }, [measureGeometry]);

  useEffect(() => {
    let cancelled = false;
    document.fonts?.ready.then(() => {
      if (!cancelled) measureGeometry();
    });
    return () => {
      cancelled = true;
    };
  }, [measureGeometry]);

  const handleTrackMouseDown = useCallback(
    (index: number, e: React.MouseEvent<HTMLDivElement>) => {
      if (activeIndexRef.current !== index) return;
      const track = trackRefs.current[index];
      if (!track) return;
      dragStateRef.current = {
        activeTrack: track,
        startX: e.pageX,
        startScroll: track.scrollLeft,
        moved: false,
      };
      track.style.scrollSnapType = "none";
    },
    [],
  );

  const handleTrackClickCapture = useCallback(
    (e: React.MouseEvent<HTMLDivElement>) => {
      if (dragStateRef.current.moved) {
        e.preventDefault();
        e.stopPropagation();
        dragStateRef.current.moved = false;
      }
    },
    [],
  );

  const slopes = useMemo<TabSlopes>(() => {
    const desktop = (viewport?.w ?? 1200) > 768;
    return computeTabSlopes(
      desktop,
      measured
        ? { h: measured.tabH, sl: measured.sl, sr: measured.sr }
        : undefined,
    );
  }, [measured, viewport]);

  const layoutMetrics = useMemo<FolderLayoutMetric[] | null>(() => {
    if (!viewport) return null;
    const desktop = viewport.w > 768;
    const containerWidth = measured?.containerWidth ?? viewport.w;
    const rOut = measured?.rOut ?? TAB_RADII.rOut;
    const rC = measured?.rC ?? TAB_RADII.rC;
    const rTop = measured?.rTop ?? TAB_RADII.rTop;
    const weights =
      measured && measured.weights.length === count
        ? measured.weights
        : projects.map((p) => Math.max(88, p.mobileTabW - MOBILE_TAB_EXTRA));

    const tabGeoms = computeTabGeometries(
      containerWidth,
      weights,
      desktop,
      rOut + rC + 2,
    );
    const useShape = supportsClipPathShape();

    return projects.map((project, i) => {
      const tab = tabGeoms[i];
      const cardW = measured?.cardSizes[i]?.w ?? containerWidth;
      const cardH = measured?.cardSizes[i]?.h ?? viewport.h;
      const tf = computeFolderTransform({
        index: i,
        count,
        activeIndex,
        hoveredIndex,
        viewportHeight: viewport.h,
        desktop,
        introStarted,
        heroBottom,
        tabHeightOverride: slopes.h,
      });
      const prevTf = computeFolderTransform({
        index: i,
        count,
        activeIndex: prevActiveIndex,
        hoveredIndex: null,
        viewportHeight: viewport.h,
        desktop,
        introStarted: true,
        heroBottom,
        tabHeightOverride: slopes.h,
      });

      let clipOuter: string | undefined;
      let clipInner: string | undefined;
      if (!useShape) {
        clipOuter = `path("${buildTabClipPath({
          cardWidth: cardW,
          cardHeight: cardH,
          tabLeft: tab.left,
          tabWidth: tab.width,
          slopes,
          inset: 0,
          rOut,
          rC,
          rTop,
        })}")`;
        clipInner = `path("${buildTabClipPath({
          cardWidth: cardW,
          cardHeight: cardH,
          tabLeft: tab.left,
          tabWidth: tab.width,
          slopes,
          inset: 1,
          rOut,
          rC,
          rTop,
        })}")`;
      }

      return {
        project,
        tab,
        tf,
        prevY: prevTf.y,
        desktop,
        clipOuter,
        clipInner,
      };
    });
  }, [
    viewport,
    measured,
    slopes,
    activeIndex,
    prevActiveIndex,
    hoveredIndex,
    introStarted,
    heroBottom,
    count,
    projects,
  ]);

  return (
    <>
      <LayoutGroup id="folder-cabinet">
        <main
          ref={cabinetRef}
          className={`cabinet-layer${!isOpen ? " is-home" : " is-focused"}`}
          aria-label="Selected work"
          style={
            {
              "--gallery-count": count,
              "--gallery-front": activeIndex ?? -1,
              "--gt-uxl": String(slopes.uxl),
              "--gt-uyl": String(slopes.uyl),
              "--gt-uxr": String(slopes.uxr),
              "--gt-uyr": String(slopes.uyr),
            } as React.CSSProperties
          }
        >
          {projects.map((project, i) => (
            <FolderSheet
              key={project.id}
              project={project}
              index={i}
              count={count}
              metric={layoutMetrics?.[i] ?? null}
              viewportHeight={viewport?.h ?? 900}
              tabHeight={slopes.h}
              activeIndex={activeIndex}
              hoveredIndex={hoveredIndex}
              introStarted={introStarted}
              booted={booted}
              isResizing={isResizing}
              reduceMotion={reduceMotion}
              aboutOpen={aboutOpen}
              aboutTransit={aboutTransit}
              onOpenProject={onOpenProject}
              onHoverProject={onHoverProject}
              onRegisterSheet={registerSheet}
              onRegisterLabel={registerLabel}
              onRegisterTrack={registerTrack}
              onTrackMouseDown={handleTrackMouseDown}
              onTrackClickCapture={handleTrackClickCapture}
            />
          ))}
        </main>
      </LayoutGroup>

      {/* External Circular Close Button */}
      <AnimatePresence>
        {isOpen && (
          <motion.button
            type="button"
            onClick={onCloseProject}
            className="terracotta-close-btn"
            aria-label="Close project"
            initial={{ opacity: 0, scale: 0.55, rotate: -90 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            exit={{ opacity: 0, scale: 0.55, rotate: -90 }}
            whileHover={{ scale: 1.08, rotate: 90 }}
            whileTap={{ scale: 0.92 }}
            transition={{ type: "spring", stiffness: 420, damping: 24 }}
          >
            <svg
              width="16"
              height="16"
              viewBox="0 0 16 16"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              aria-hidden="true"
            >
              <path d="M3.5 3.5l9 9M12.5 3.5l-9 9" />
            </svg>
          </motion.button>
        )}
      </AnimatePresence>

      {/* Desktop Keyboard Arrow Cluster */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            className="kbd-cluster"
            aria-label="Keyboard navigation"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="kbd-row">
              <motion.button
                type="button"
                onClick={() => onKeyClusterClick("ArrowUp")}
                className={`kbd-cap${flashedKey === "ArrowUp" ? " is-active" : ""}`}
                title="Previous project (↑)"
                aria-label="Previous project"
                animate={{ scale: flashedKey === "ArrowUp" ? 0.85 : 1 }}
                whileTap={{ scale: 0.85 }}
                transition={{ type: "spring", stiffness: 500, damping: 26 }}
              >
                ↑
              </motion.button>
            </div>
            <div className="kbd-row">
              <motion.button
                type="button"
                onClick={() => onKeyClusterClick("ArrowLeft")}
                className={`kbd-cap${flashedKey === "ArrowLeft" ? " is-active" : ""}`}
                title="Previous slide (←)"
                aria-label="Previous slide"
                animate={{ scale: flashedKey === "ArrowLeft" ? 0.85 : 1 }}
                whileTap={{ scale: 0.85 }}
                transition={{ type: "spring", stiffness: 500, damping: 26 }}
              >
                ←
              </motion.button>
              <motion.button
                type="button"
                onClick={() => onKeyClusterClick("ArrowDown")}
                className={`kbd-cap${flashedKey === "ArrowDown" ? " is-active" : ""}`}
                title="Next project (↓)"
                aria-label="Next project"
                animate={{ scale: flashedKey === "ArrowDown" ? 0.85 : 1 }}
                whileTap={{ scale: 0.85 }}
                transition={{ type: "spring", stiffness: 500, damping: 26 }}
              >
                ↓
              </motion.button>
              <motion.button
                type="button"
                onClick={() => onKeyClusterClick("ArrowRight")}
                className={`kbd-cap${flashedKey === "ArrowRight" ? " is-active" : ""}`}
                title="Next slide (→)"
                aria-label="Next slide"
                animate={{ scale: flashedKey === "ArrowRight" ? 0.85 : 1 }}
                whileTap={{ scale: 0.85 }}
                transition={{ type: "spring", stiffness: 500, damping: 26 }}
              >
                →
              </motion.button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
});