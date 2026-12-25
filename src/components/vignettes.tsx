import type { ReactNode } from "react";

/* Small drawn scenes, one for each service. They are decorative, so screen readers skip them. */

const N = "#001848", B = "#0060D8", C = "#5CC8F5", I = "#EDF5FD", K = "#CFE5FA", S = "#41506B", L = "#C9D6E6", W = "#FFFFFF";

type RectProps = { x: number; y: number; w: number; h: number; fill: string; r?: number };
const R = ({ x, y, w, h, fill, r = 0 }: RectProps) => <rect x={x} y={y} width={w} height={h} rx={r} fill={fill} />;

type TextProps = { x: number; y: number; size: number; fill?: string; head?: boolean; bold?: boolean; mid?: boolean; end?: boolean; children: ReactNode };
const T = ({ x, y, size, fill = N, head, bold, mid, end, children }: TextProps) => (
  <text x={x} y={y} fontSize={size} fill={fill} textAnchor={mid ? "middle" : end ? "end" : undefined} className={head ? "font-head font-semibold" : bold ? "font-semibold" : "font-medium"}>
    {children}
  </text>
);

/** A panel with rounded top corners that runs off the bottom edge of its card. */
const Sheet = ({ x, y, w, h, fill = W }: { x: number; y: number; w: number; h: number; fill?: string }) => (
  <path d={`M${x} ${y + 14}a14 14 0 0 1 14-14h${w - 28}a14 14 0 0 1 14 14v${h}H${x}z`} fill={fill} />
);

function Svg({ w, h, children }: { w: number; h: number; children: ReactNode }) {
  return (
    <svg viewBox={`0 0 ${w} ${h}`} aria-hidden="true" focusable="false" className="art service-art mt-auto block h-auto w-full">
      {children}
    </svg>
  );
}

const Bottle = () => <path d="M53 20h22v14c10 3 14 8 14 18v40a8 8 0 0 1-8 8H47a8 8 0 0 1-8-8V52c0-10 4-15 14-18z" fill={B} />;
const Tee = () => <path d="M30 38 52 24h24l22 14-13 20-7-5v44H50V53l-7 5z" fill={N} />;
const Mug = () => (<><path d="M32 42h46v46a10 10 0 0 1-10 10H42a10 10 0 0 1-10-10z" fill={C} /><path d="M80 52h8a14 14 0 0 1 0 28h-8" fill="none" stroke={C} strokeWidth="7" /></>);

function Custom() {
  return (
    <Svg w={720} h={300}>
      <Sheet x={40} y={14} w={560} h={300} />
      <path d="M40 28a14 14 0 0 1 14-14h532a14 14 0 0 1 14 14v26H40z" fill={K} />
      <T x={58} y={41} size={16} fill={S}>yourcompany.com/quote</T>
      <T x={72} y={88} size={15} fill={S}>From</T><R x={72} y={97} w={230} h={42} fill={I} r={8} /><T x={86} y={124} size={17}>Luton Airport</T>
      <T x={72} y={164} size={15} fill={S}>To</T><R x={72} y={173} w={230} h={42} fill={I} r={8} /><T x={86} y={200} size={17}>Central London</T>
      <R x={72} y={232} w={230} h={46} fill={B} r={9} /><T x={187} y={261} size={17} fill={W} bold mid>Show my fare</T>
      <clipPath id="map"><rect x="330" y="76" width="246" height="202" rx="12" /></clipPath>
      <g clipPath="url(#map)"><R x={330} y={76} w={246} h={202} fill={K} /><path d="M330 146 576 116M330 228 576 212M400 76 432 280M510 76 496 280" stroke={W} strokeWidth="9" /></g>
      <path d="M372 244 408 138 505 126 524 102" fill="none" stroke={B} strokeWidth="7" strokeLinejoin="round" strokeLinecap="round" />
      <circle cx="372" cy="244" r="11" fill={N} /><circle cx="524" cy="102" r="11" fill={B} />
      <R x={536} y={134} w={156} h={132} fill={C} r={14} /><T x={556} y={165} size={15}>Your fare</T><T x={556} y={200} size={25} head>Fixed</T><T x={556} y={228} size={14}>Saloon car</T><T x={556} y={248} size={14}>Up to 3 people</T>
    </Svg>
  );
}

function Shopify() {
  const items: [number, string, string, string, ReactNode][] = [[50, I, "Bottle", "In stock", <Bottle key="b" />], [186, K, "T-shirt", "3 sizes", <Tee key="t" />], [322, N, "Mug", "2 colours", <Mug key="m" />]];
  return (
    <Svg w={500} h={262}>
      <Sheet x={30} y={14} w={440} h={260} /><T x={50} y={50} size={22} head>New in</T><T x={450} y={49} size={16} fill={B} bold end>Basket 2</T>
      {items.map(([x, fill, name, note, art]) => (<g key={name} transform={`translate(${x} 70)`}><R x={0} y={0} w={128} h={122} fill={fill} r={12} />{art}<T x={2} y={146} size={16} bold>{name}</T><T x={2} y={167} size={14} fill={S}>{note}</T></g>))}
    </Svg>
  );
}

function Builder() {
  return (
    <Svg w={400} h={220}>
      <Sheet x={28} y={14} w={344} h={220} /><path d="M28 28a14 14 0 0 1 14-14h316a14 14 0 0 1 14 14v28H28z" fill={N} />
      <T x={48} y={42} size={18} fill={W} head>B</T><T x={78} y={42} size={16} fill={W} head>H2</T><path d="M124 29h22M124 36h16M124 43h22" stroke={W} strokeWidth="3" />
      <R x={284} y={22} w={72} h={27} fill={B} r={7} /><T x={320} y={41} size={15} fill={W} bold mid>Save</T>
      <rect x="48" y="76" width="304" height="52" rx="8" fill={I} stroke={B} strokeWidth="2.5" /><T x={62} y={110} size={22} head>Opening hours</T>
      <T x={50} y={158} size={16} fill={S}>Monday to Friday, 9am to 6pm</T><T x={50} y={182} size={16} fill={S}>Saturday, 10am to 4pm</T><T x={50} y={206} size={16} fill={S}>Closed on Sunday</T>
      <path d="M306 106l0 34 9-8 7 15 8-4-7-14 12-1z" fill={N} stroke={W} strokeWidth="2" />
    </Svg>
  );
}

function Basket() {
  return (
    <Svg w={400} h={236}>
      <Sheet x={28} y={14} w={344} h={236} /><T x={48} y={48} size={20} head>Your order</T>
      <R x={48} y={66} w={48} h={48} fill={I} r={9} /><g transform="translate(47 65) scale(.4)"><Bottle /></g><T x={110} y={86} size={16} bold>Water bottle</T><T x={110} y={106} size={14} fill={S}>Blue, 750 ml</T><T x={350} y={95} size={16} end>× 1</T>
      <R x={48} y={124} w={48} h={48} fill={K} r={9} /><g transform="translate(47 124) scale(.4)"><Tee /></g><T x={110} y={144} size={16} bold>Cotton T-shirt</T><T x={110} y={164} size={14} fill={S}>Navy, medium</T><T x={350} y={153} size={16} end>× 2</T>
      <R x={48} y={186} w={304} h={42} fill={N} r={9} /><T x={200} y={213} size={17} fill={W} bold mid>Pay by card</T>
    </Svg>
  );
}

function Screens() {
  const frame = (x: number) => <rect x={x} y="16" width="96" height="198" rx="14" fill={W} stroke={B} strokeWidth="2.5" />;
  return (
    <Svg w={400} h={220}>
      {frame(28)}{frame(152)}{frame(276)}
      <T x={76} y={44} size={14} head mid>Pick</T>{[0, 1, 2, 3, 4, 5].map((i) => <R key={i} x={42 + (i % 2) * 36} y={58 + Math.floor(i / 2) * 32} w={32} h={27} fill={i === 3 ? B : K} r={6} />)}<R x={42} y={172} w={68} h={27} fill={B} r={7} /><T x={76} y={190} size={13} fill={W} bold mid>Next</T>
      <T x={200} y={44} size={14} head mid>Details</T>{["Name", "Email", "Phone"].map((l, i) => <g key={l}><R x={166} y={58 + i * 32} w={68} h={27} fill={I} r={6} /><T x={174} y={76 + i * 32} size={12} fill={S}>{l}</T></g>)}<R x={166} y={172} w={68} h={27} fill={B} r={7} /><T x={200} y={190} size={13} fill={W} bold mid>Book</T>
      <R x={290} y={32} w={68} h={104} fill={B} r={10} /><path d="M306 84l13 13 25-28" fill="none" stroke={W} strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" /><T x={324} y={164} size={14} head mid>Booked</T><T x={324} y={184} size={12} fill={S} mid>See you then</T>
      <path d="M126 186h20M250 186h20M139 179l8 7-8 7M263 179l8 7-8 7" fill="none" stroke={N} strokeWidth="3" />
    </Svg>
  );
}

function Print() {
  return (
    <Svg w={500} h={256}>
      <g transform="rotate(-7 150 160)"><R x={58} y={34} w={192} h={270} fill={N} r={12} /><path d="M58 222 250 92V304H58z" fill={C} /><T x={82} y={92} size={34} fill={W} head>Open</T><T x={82} y={128} size={34} fill={W} head>house</T><T x={82} y={240} size={17} bold>Saturday, 11am</T></g>
      <g transform="rotate(5 340 150)"><R x={256} y={54} w={200} h={124} fill={W} r={12} /><circle cx="296" cy="98" r="19" fill={B} /><T x={330} y={96} size={18} head>Sana Malik</T><T x={330} y={117} size={14} fill={S}>Head baker</T><T x={278} y={156} size={14} fill={S}>hello@example.com</T></g>
      <path d="M296 216a12 12 0 0 1 12-12h72v60h-84z" fill={B} /><T x={312} y={246} size={34} fill={W} head>Aa</T><R x={380} y={204} w={44} h={60} fill={C} /><path d="M424 204h34a12 12 0 0 1 12 12v48h-46z" fill={N} />
    </Svg>
  );
}

function Search() {
  return (
    <Svg w={720} h={262}>
      <rect x="40" y="12" width="400" height="50" rx="25" fill={W} stroke={L} strokeWidth="2" /><T x={64} y={44} size={20}>airport taxi luton</T><circle cx="404" cy="35" r="9" fill="none" stroke={B} strokeWidth="4" /><path d="M411 42l9 9" stroke={B} strokeWidth="4" strokeLinecap="round" />
      <R x={40} y={78} w={400} h={82} fill={K} r={12} /><T x={58} y={105} size={18} fill="#0055C4" bold>Luton airport taxis, fixed fares</T><T x={58} y={127} size={15} fill="#2B3B5C">See your price before you book. Pickups</T><T x={58} y={146} size={15} fill="#2B3B5C">day and night from the arrivals hall.</T>
      <T x={58} y={188} size={16} fill="#0055C4" bold>How to get from Luton to London</T><T x={58} y={208} size={14} fill={S}>Train, coach and taxi compared</T><T x={58} y={240} size={16} fill="#0055C4" bold>Luton airport drop-off guide</T>
      <T x={472} y={36} size={17} head>Visits from search</T><path d="M472 70H690M472 118H690M472 166H690M472 214H690" stroke={L} strokeWidth="2" /><path d="M472 210 512 200 547 204 587 164 622 154 657 108 690 78V262H472z" fill={B} fillOpacity=".14" /><path d="M472 210 512 200 547 204 587 164 622 154 657 108 690 78" fill="none" stroke={B} strokeWidth="6" strokeLinejoin="round" strokeLinecap="round" />
    </Svg>
  );
}

function Timeline() {
  return (
    <Svg w={400} h={220}>
      <clipPath id="clip"><rect x="28" y="12" width="344" height="122" rx="14" /></clipPath>
      <g clipPath="url(#clip)"><R x={28} y={12} w={344} h={122} fill="#0A2E6E" /><path d="M28 134 130 56 196 106 262 44 372 134z" fill={B} /></g><circle cx="200" cy="70" r="26" fill={W} /><path d="M192 57l22 13-22 13z" fill={N} /><T x={200} y={124} size={15} fill={W} bold mid>Fresh out of the oven</T>
      <R x={28} y={150} w={130} h={28} fill={C} r={7} /><T x={40} y={169} size={13}>Kitchen</T><R x={162} y={150} w={90} h={28} fill={B} r={7} /><T x={174} y={169} size={13} fill={W}>Oven</T><R x={256} y={150} w={116} h={28} fill={C} r={7} /><T x={268} y={169} size={13}>Counter</T>
      <R x={28} y={184} w={200} h={26} fill="#2A4C88" r={7} /><T x={40} y={202} size={13} fill={W}>Voice</T><R x={234} y={184} w={138} h={26} fill="#2A4C88" r={7} /><T x={246} y={202} size={13} fill={W}>Music</T><path d="M190 142v78" stroke={W} strokeWidth="3" /><path d="M182 138h16l-8 11z" fill={W} />
    </Svg>
  );
}

function Calendar() {
  const posts: Record<number, [string, string, string]> = { 0: [B, W, "Offer"], 2: [N, W, "Reel"], 4: [C, N, "Tip"], 8: [C, N, "Story"], 10: [B, W, "Reel"], 12: [N, W, "Q&A"] };
  return (
    <Svg w={400} h={220}>
      <Sheet x={28} y={14} w={344} h={220} /><T x={48} y={46} size={19} head>Next two weeks</T>
      {["M", "T", "W", "T", "F", "S", "S"].map((d, i) => <T key={i} x={62 + i * 46} y={76} size={14} fill={S} mid>{d}</T>)}
      {Array.from({ length: 14 }, (_, i) => { const p = posts[i], x = 42 + (i % 7) * 46, y = 88 + Math.floor(i / 7) * 60; return <g key={i}><R x={x} y={y} w={41} h={54} fill={p?.[0] ?? I} r={8} />{p ? <T x={x + 20.5} y={y + 32} size={12} fill={p[1]} bold mid>{p[2]}</T> : null}</g>; })}
    </Svg>
  );
}

function Flow() {
  return (
    <Svg w={400} h={220}>
      <path d="M130 62h38v52h38M130 174h38v-60" fill="none" stroke={B} strokeWidth="3" strokeLinejoin="round" /><path d="M276 114h16" stroke={B} strokeWidth="3" />
      <R x={26} y={34} w={106} h={56} fill={W} r={12} /><T x={79} y={58} size={15} bold mid>New email</T><T x={79} y={77} size={12} fill={S} mid>Asks for a price</T><R x={26} y={146} w={106} h={56} fill={W} r={12} /><T x={79} y={170} size={15} bold mid>Web form</T><T x={79} y={189} size={12} fill={S} mid>Wants to book</T>
      <R x={204} y={76} w={76} h={76} fill={B} r={16} /><T x={242} y={121} size={19} fill={W} head mid>Sort</T><R x={290} y={82} w={98} h={64} fill={N} r={12} /><T x={339} y={109} size={16} fill={W} bold mid>Reply</T><T x={339} y={129} size={12} fill={C} mid>for you to check</T>
    </Svg>
  );
}

const map: Record<string, () => ReactNode> = {
  "custom-website-development": Custom, "shopify-stores": Shopify, "wordpress-squarespace-wix-development": Builder, "ecommerce-solutions": Basket, "ui-ux-design": Screens,
  "graphic-design": Print, seo: Search, "video-editing": Timeline, "social-media-management": Calendar, "ai-automation": Flow,
};

export function Vignette({ slug }: { slug: string }) {
  const Art = map[slug];
  return Art ? <Art /> : null;
}
