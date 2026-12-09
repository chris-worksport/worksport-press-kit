/* Terravis Energy media room — data. Rendering comes from js/press.js (loaded first). */

const TVE_BUNDLES = [
  { file: 'downloads/Terravis-Energy-Press-Kit.zip', name: 'Terravis Energy Press Kit — Everything', thumb: 'terravis/thumbs/aetherlux3-front-right.jpg',
    desc: 'Terravis and AetherLux logos, full-resolution AetherLux renders and the Terravis brand guide.', all: true,
    items: () => [...TVE_IMAGES.map(i => imageItem(i)), ...logoItems(TVE_LOGOS, null), pdfItem('AetherLux Launch Brochure 2026', 'docs/AetherLux-Launch-Brochure-2026.pdf'), pdfItem('Terravis Energy Brand Guide 2026', 'docs/Terravis-Energy-Brand-Guide-2026.pdf')] },
  { file: 'downloads/Terravis-Logos.zip', name: 'Terravis & AetherLux Logos', thumb: 'logos/terravis/TVE-logo-white.svg', pad: true, dark: true,
    desc: 'Terravis Energy wordmark (SVG, PNG), the white mono mark for small sizes, and the AetherLux logo and badge.',
    items: () => logoItems(TVE_LOGOS, null) },
  { file: 'downloads/Terravis-AetherLux-Renders.zip', name: 'AetherLux Renders (Full Resolution)', thumb: 'terravis/thumbs/aetherlux3-home-winter-evening.jpg',
    desc: 'The December 2026 AetherLux 3.0 render package (nine studio views, six detail views, seven home scenes), indoor units and production photographs.',
    items: () => TVE_IMAGES.map(i => imageItem(i)) },
  { file: 'docs/AetherLux-Launch-Brochure-2026.pdf', name: 'AetherLux Launch Brochure (PDF)', thumb: 'terravis/thumbs/aetherlux3-front.jpg',
    desc: 'The AetherLux™ launch brochure (v5.6, November 2026): product story, ZeroFrost™ technology, specifications and lab results.',
    items: () => [pdfItem('AetherLux Launch Brochure 2026', 'docs/AetherLux-Launch-Brochure-2026.pdf')] },
  { file: 'downloads/Terravis-Brand-Guide.zip', name: 'Terravis Brand Guide (PDF)', thumb: 'logos/terravis/20261119-AetherLux-AppLogo-PNG.png', pad: true, dark: true,
    desc: 'Logo usage, colour and typography for Terravis Energy, AetherLux and ZeroFrost.',
    items: () => [pdfItem('Terravis Energy Brand Guide 2026', 'docs/Terravis-Energy-Brand-Guide-2026.pdf')] },
];

const TVE_LOGOS = [
  { name: 'Terravis Energy — on dark', bg: 'dark', src: 'logos/terravis/TVE-logo-white.svg', files: { SVG: 'logos/terravis/TVE-logo-white.svg' } },
  { name: 'Terravis Energy — on light', bg: '', src: 'logos/terravis/TVE_Logo_20250305.png', files: { PNG: 'logos/terravis/TVE_Logo_20250305.png' } },
  { name: 'Terravis Energy — mono (white), small sizes & nav', bg: 'dark', src: 'logos/terravis/TVE-logo-mono-white.svg', files: { SVG: 'logos/terravis/TVE-logo-mono-white.svg', PNG: 'logos/terravis/TVE-logo-mono-white.png' } },
  { name: 'AetherLux — app icon', bg: 'dark', emblem: true, src: 'logos/terravis/20261119-AetherLux-AppLogo-PNG.png', files: { SVG: 'logos/terravis/20261119-AetherLux-AppLogo-SVG.svg', PNG: 'logos/terravis/20261119-AetherLux-AppLogo-PNG.png', PDF: 'logos/terravis/20261119-AetherLux-AppLogo-PDF.pdf' } },
  { name: 'AetherLux — badge', bg: '', emblem: true, src: 'logos/terravis/AetherLux-Badge.svg', files: { SVG: 'logos/terravis/AetherLux-Badge.svg' } },
];

/* Newest first: the AetherLux 3.0 render package (December 2026, Box › Marketing › 3. Media Repository › 4. 3D Renders › Product Specific › Terravis › 2. AetherLux 3.0 › 2. Renders):
   nine studio views, six detail views and seven in-situ home scenes, followed by production photographs and the indoor units.
   The November 2026 outdoor views and the winter home concept scenes were retired from the gallery on 2026-12-05 (files kept for the hero and brand guide).
   4th value 'fit' shows the whole render in the tile instead of cropping it. */
const TVE_IMAGES = [
  ['aetherlux3-front-right.png', 'AetherLux 3.0 outdoor unit, front three-quarter right', 'render', 'fit'],
  ['aetherlux3-front.png', 'AetherLux 3.0 outdoor unit, front', 'render', 'fit'],
  ['aetherlux3-front-left.png', 'AetherLux 3.0 outdoor unit, front three-quarter left', 'render', 'fit'],
  ['aetherlux3-home-winter-evening.png', 'AetherLux 3.0 on a snowy evening', 'home'],
  ['aetherlux3-home-modern-summer.png', 'AetherLux 3.0 beside a modern home, summer', 'home'],
  ['aetherlux3-rear-right.png', 'AetherLux 3.0 outdoor unit, rear three-quarter right', 'render', 'fit'],
  ['aetherlux3-rear.png', 'AetherLux 3.0 outdoor unit, rear', 'render', 'fit'],
  ['aetherlux3-rear-left.png', 'AetherLux 3.0 outdoor unit, rear three-quarter left', 'render', 'fit'],
  ['aetherlux3-side-right.png', 'AetherLux 3.0 outdoor unit, right side', 'render', 'fit'],
  ['aetherlux3-side-left.png', 'AetherLux 3.0 outdoor unit, left side', 'render', 'fit'],
  ['aetherlux3-top.png', 'AetherLux 3.0 outdoor unit, top', 'render', 'fit'],
  ['aetherlux3-home-winter-street.png', 'AetherLux 3.0 in a winter neighbourhood', 'home'],
  ['aetherlux3-home-patio-garden.png', 'AetherLux 3.0 by a patio garden', 'home'],
  ['aetherlux3-home-garden-terrace.png', 'AetherLux 3.0 on a garden terrace', 'home'],
  ['aetherlux3-home-mountain-winter.png', 'AetherLux 3.0 in a mountain town, winter', 'home'],
  ['aetherlux3-comparison-frost-vs-zerofrost.png', 'Conventional heat pump iced over (left) and AetherLux with ZeroFrost (right)', 'home'],
  ['aetherlux3-detail-handle-coil.png', 'AetherLux 3.0 detail: coil and lifting handle', 'render', 'fit'],
  ['aetherlux3-detail-valves.png', 'AetherLux 3.0 detail: service valves', 'render', 'fit'],
  ['aetherlux3-detail-front-label.png', 'AetherLux 3.0 detail: front badge', 'render', 'fit'],
  ['aetherlux3-detail-side-label.png', 'AetherLux 3.0 detail: side label', 'render', 'fit'],
  ['aetherlux3-detail-feet.png', 'AetherLux 3.0 detail: mounting feet', 'render', 'fit'],
  ['aetherlux3-detail-top-finish.png', 'AetherLux 3.0 detail: top panel finish', 'render', 'fit'],
  /* Production and sample photographs (TVE Library › Image Assets). Exterior views only. */
  ['aetherlux-photo-production-line.jpg', 'AetherLux units on the production line', 'photo'],
  ['aetherlux-photo-units-factory.jpg', 'AetherLux units at the factory', 'photo'],
  ['aetherlux-photo-unit-front.jpg', 'AetherLux unit, front', 'photo'],
  ['aetherlux-photo-unit-rear.jpg', 'AetherLux unit, rear', 'photo'],
  ['aetherlux-photo-unit-side.jpg', 'AetherLux unit, side', 'photo'],
  ['aetherlux-photo-unit-profile.jpg', 'AetherLux unit, profile', 'photo'],
  ['aetherlux-photo-coil-side.jpg', 'AetherLux coil side', 'photo'],
  ['aetherlux-photo-coil-detail.jpg', 'AetherLux coil detail', 'photo'],
  ['aetherlux-photo-fan-detail.jpg', 'AetherLux fan detail', 'photo'],
  ['aetherlux-photo-badge.png', 'AetherLux 3.0 badge', 'photo'],
  ['aetherlux-photo-badge-on-unit.png', 'AetherLux 3.0 badge on the unit', 'photo'],
  ['aetherlux-photo-emblem.png', 'AetherLux emblem', 'photo'],
  ['aetherlux-photo-packaging.jpg', 'AetherLux retail packaging', 'photo'],
  ['aetherlux-photo-crates.png', 'AetherLux units crated for shipping', 'photo'],
  ['aetherlux-indoor-unit.png', 'AetherLux indoor unit', 'render', 'fit'],
  ['aetherlux-indoor-unit-angle.png', 'AetherLux indoor unit, angle', 'render', 'fit'],
];

/* Video: finished pieces only. Raw demo footage (Oct 2026 "Unstoppable", "Death Valley", IDU mass production) stays in the TVE Library. */
const TVE_VIDEOS = [
  { src: 'mp4', file: 'video/box-tve-humidity-test.mp4', poster: 'video/box-tve-humidity-test.jpg', title: 'AetherLux™ inside the test chamber: high-humidity performance test', note: '4:50 · Dec 2026 · Box · 1280 px web copy; 4K master on request' },
  { src: 'mp4', file: 'video/AetherLux-Commercial-720p.mp4', poster: 'terravis/web/aetherlux-winter-exterior.jpg', title: 'AetherLux™ commercial', note: '3 min · 720p web copy; 4K master on request' },
  { src: 'mp4', file: 'video/aetherlux-pro-in-action.mp4', poster: 'terravis/web/aetherlux-outdoor-front-right.jpg', title: 'AetherLux Pro in action', note: 'Short clip from aetherlux.terravisenergy.com' },
  { src: 'mp4', file: 'video/box-tve-the-proof.mp4', poster: 'video/box-tve-the-proof.jpg', title: 'The Proof', note: '1:20 · 2025 · Box' },
  { src: 'mp4', file: 'video/box-tve-investor-video.mp4', poster: 'video/box-tve-investor-video.jpg', title: 'Terravis Energy investor video', note: '1:44 · 2025 · Box' },
  /* Motion graphics from the TVE Library (AetherLux_ESD_v11_Package/motion) */
  { src: 'mp4', file: 'video/tve-motion-snow-backdrop.mp4', poster: 'video/tve-motion-snow-backdrop.jpg', title: 'AetherLux in falling snow (loop)', note: 'Motion graphic · TVE Library' },
  { src: 'mp4', file: 'video/tve-motion-snowing.mp4', poster: 'video/tve-motion-snowing.jpg', title: 'AetherLux, snowy evening (loop)', note: 'Motion graphic · TVE Library' },
  { src: 'mp4', file: 'video/tve-motion-frost-coil.mp4', poster: 'video/tve-motion-frost-coil.jpg', title: 'Heating with a frost-free outdoor coil', note: 'Motion graphic · TVE Library' },
  { src: 'mp4', file: 'video/tve-motion-zerofrost-vs-conventional.mp4', poster: 'video/tve-motion-zerofrost-vs-conventional.jpg', title: 'ZeroFrost™ vs a conventional heat pump', note: 'Motion graphic · TVE Library' },
  { src: 'mp4', file: 'video/tve-motion-three-zones.mp4', poster: 'video/tve-motion-three-zones.jpg', title: 'One outdoor unit, three indoor zones', note: 'Motion graphic · TVE Library' },
];

const TVE_NEWS = [
  ['February 12, 2026', 'Worksport Confirms Government Evaluating AetherLux™ Heat Pump for Potential Long-Term Supply Deal; Certification Accelerated', 'https://investors.worksport.com/post/worksport-confirms-government-evaluating-aetherlux-tm-heat-pump-for-potentiallong-term-supply-deal-certification-accelerated'],
  ['January 27, 2026', 'Worksport Subsidiary Terravis Energy Selects Major Asian Manufacturing Partner for Breakthrough ZeroFrost™ Heat Pump; Announces Path to Commercialization Within 2026', 'https://investors.worksport.com/post/worksport-subsidiary-terravis-energy-selects-major-asian-manufacturing-partner-for-breakthrough-zerofrost-tm-heat-pump-announces-path-to-commercialization-within-2026'],
  ['2026', 'Worksport Secures U.S. Patent for “Industry-First” ZeroFrost Heat Pump Through Its Subsidiary, Terravis Energy', 'https://investors.worksport.com/post/worksport-nasdaq-wksp-secures-u-s-patent-for-industry-first-zerofrost-heat-pump-through-its-subsidiary-terravis-energy'],
  ['October 6, 2025', 'Worksport Subsidiary Terravis Energy Selected for Competitive NTAP Award to Analyze ZeroFrost™ Heat Pump Technology in Alaska', 'https://investors.worksport.com/post/worksport-subsidiary-terravis-energy-selected-for-competitive-ntap-award-to-analyze-zerofrost-tm-heat-pump-technology-in-alaska'],
  ['March 6, 2025', 'AetherLux’s ZeroFrost™ Heat Pump Technology: Proven, Measured, and Setting a New Standard in the HVAC Industry', 'https://investors.worksport.com/post/aetherluxs-zerofrost-tm-heat-pump-technology-proven-measured-and-setting-a-new-standard-in-the-hvac-industry'],
  ['February 11, 2025', 'Worksport Subsidiary Terravis Energy Unveils Revolutionary Heat Pump, Eliminating Defrost Cycles and Shattering Performance Standards: AetherLux™', 'https://investors.worksport.com/post/worksport-subsidiary-terravis-energy-unveils-revolutionary-heat-pump-eliminating-defrost-cycles-shattering-performance-standards-aetherlux-tm'],
  ['January 22, 2025', 'Worksport Subsidiary Terravis Energy Announces Two Major Heat Pump Breakthroughs, Begins 20-Day Countdown', 'https://investors.worksport.com/post/worksport-subsidiary-terravis-energy-announces-two-major-heat-pump-breakthroughs-begins-20-day-countdown'],
];

if (!window.KIT.player) document.addEventListener('DOMContentLoaded', async () => {
  await loadManifest();
  renderBundles(TVE_BUNDLES); renderLogos(TVE_LOGOS, null); renderGallery(TVE_IMAGES, MOBILE ? 4 : 99); renderVideos(TVE_VIDEOS, 99); renderNews(TVE_NEWS, 99);
  wireCommon();
});
