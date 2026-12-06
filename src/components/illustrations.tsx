import type { VisualKind } from '@/content/portfolio';
import { ArtworkMotion } from './artwork-motion';

export function SystemsArtwork() {
  return (
    <ArtworkMotion>
      <div className="art-kicker"><span className="tiny-cross" /> A CONNECTED WAY OF THINKING</div>
      <svg viewBox="0 0 500 480" fill="none" aria-hidden="true">
        <defs>
          <pattern id="hero-grid" width="25" height="25" patternUnits="userSpaceOnUse"><path d="M25 0H0V25" stroke="currentColor" strokeOpacity=".08" /></pattern>
          <linearGradient id="ribbon" x1="75" y1="70" x2="400" y2="410" gradientUnits="userSpaceOnUse"><stop stopColor="#9c4e5d"/><stop offset=".5" stopColor="#6f2638"/><stop offset="1" stopColor="#381c25"/></linearGradient>
          <linearGradient id="ribbon-light" x1="120" y1="180" x2="390" y2="370" gradientUnits="userSpaceOnUse"><stop stopColor="#e4b0aa"/><stop offset="1" stopColor="#945362"/></linearGradient>
        </defs>
        <rect x="25" y="10" width="450" height="450" fill="url(#hero-grid)" />
        <circle cx="250" cy="235" r="194" stroke="#aaa59c" strokeDasharray="2 7" />
        <path d="M30 235H470M250 15V455" stroke="#b4aea5" strokeWidth=".7" />
        <g className="hero-animated orbital-motion">
          <g className="orbital-lines" transform="rotate(-32 250 235)">
            {Array.from({length: 10}, (_, i) => <ellipse key={i} cx="250" cy="235" rx={172 - i * 6} ry={52 + i * 10} stroke="#2e302b" strokeWidth=".65" opacity={.25 + i * .045} />)}
          </g>
        </g>
        <g className="hero-animated hero-ribbon">
        <path d="M153 75C291 6 431 155 349 248C301 304 186 257 144 323C116 367 150 412 197 420" stroke="url(#ribbon)" strokeWidth="61" />
        <path d="M152 75C265 34 376 169 320 229C274 278 164 249 133 323C108 380 161 410 197 420" stroke="url(#ribbon-light)" strokeWidth="2" />
        <path d="M153 75C291 6 431 155 349 248" stroke="#dcb6b5" strokeWidth=".7" transform="translate(18 18)" />
        <ellipse cx="167" cy="64" rx="30.5" ry="13" transform="rotate(-22 167 64)" fill="#b16c75" />
        <ellipse cx="196" cy="420" rx="30.5" ry="10" transform="rotate(16 196 420)" fill="#38202a" />
        </g>
        <path d="M58 235L98 235M402 235H442" stroke="#2b2c28" />
        <circle cx="80" cy="235" r="6" fill="#f7f5ef" stroke="#2b2c28" />
        <circle cx="423" cy="235" r="6" fill="#722c40" />
        <g className="hero-animated hero-orbit-dot"><circle cx="250" cy="42" r="5" fill="#2b2c28" /></g>
        <path d="M385 94L416 63H460M91 356L61 386H20" stroke="#8c867c" />
        <g fill="#8c867c"><circle cx="385" cy="94" r="3"/><circle cx="91" cy="356" r="3"/></g>
      </svg>
      <figcaption><span>DATA</span><span className="art-caption-line"/><span>SOFTWARE</span><span className="art-caption-line"/><span>IMPACT</span></figcaption>
      <span className="art-side-note">CURIOSITY, CONNECTED.</span>
    </ArtworkMotion>
  );
}

export function ProjectVisual({kind}: {kind: VisualKind}) {
  return <div className={`project-visual visual-${kind}`} aria-hidden="true">
    {kind === 'research' ? <div className="research-sketch"><span className="sketch-label">A CLOSER LOOK AT THE ANSWER</span><div className="text-fragments"><i/><i/><i className="fragment-pass"/><i/><i className="fragment-flag"/><i/><i className="fragment-abstain"/><i/></div><div className="decision-key"><span>Pass</span><span>Flag</span><span>Abstain</span></div></div>
    : kind === 'oracle' ? <div className="integration-sketch"><span>FUSION</span><i/><strong>OIC</strong><i/><span>CONNECTED<br/>SYSTEMS</span><div className="integration-caption">Report · Transform · Integrate</div></div>
    : kind === 'automation' ? <div className="automation-sketch"><div><strong>30</strong><span>about 30 days</span></div><span className="metric-line"/><div><strong>5</strong><span>working days</span></div><p>A workflow, rethought.</p></div>
    : kind === 'institute' ? <div className="institute-sketch">
        <div className="institute-sketch-heading"><span>LUMINALEARN</span><span className="institute-status-dot"/></div>
        <div className="institute-sketch-body">
          <div className="institute-id"><svg viewBox="0 0 64 64" fill="none"><path d="M4 4H24V24H4ZM40 4H60V24H40ZM4 40H24V60H4Z" stroke="currentColor" strokeWidth="3"/><path d="M10 10H18V18H10ZM46 10H54V18H46ZM10 46H18V54H10ZM30 4H34V18H30ZM30 24H40V34H30ZM4 30H18V34H4ZM22 30H26V40H22ZM30 40H40V50H30ZM44 30H60V34H44ZM46 40H50V54H46ZM54 40H60V46H54ZM30 56H40V60H30ZM54 52H60V60H54Z" fill="currentColor"/></svg><span>STUDENT ID</span></div>
          <div className="institute-steps"><span><i/>QR check-in</span><span><i/>Fee recorded</span><span><i/>SMS sent</span></div>
        </div>
        <p className="institute-sketch-footer">One platform · Five roles</p>
      </div>
    : <svg viewBox="0 0 400 230" fill="none">
        {kind === 'diet' && <><circle cx="200" cy="115" r="82" stroke="currentColor" strokeWidth="1"/><circle cx="200" cy="115" r="66" stroke="currentColor" strokeWidth=".6"/><path d="M186 157C128 133 137 79 179 76C213 74 209 117 186 157Z" fill="#849678"/><path d="M184 151L171 89M176 112L193 98M178 126L155 112" stroke="#e7ecd9"/><path d="M197 125C201 79 251 67 261 102C272 136 233 159 197 125Z" fill="#b96d59"/><path d="M214 112L248 101M212 123L251 118" stroke="#e5bba3"/><circle cx="220" cy="156" r="14" fill="#cfb46a"/><circle cx="244" cy="142" r="11" fill="#cfb46a"/><path d="M83 67V160M74 67V96Q83 109 92 96V67M312 67V160M312 67C333 91 330 113 312 116" stroke="currentColor" strokeWidth="1.5"/></>}
        {kind === 'air' && <><path d="M50 169H350M50 50V169" stroke="currentColor" opacity=".25"/>{[70,100,130].map(y=><path key={y} d={`M50 ${y}H350`} stroke="currentColor" strokeDasharray="3 5" opacity=".15"/>)}<path d="M50 150C87 145 92 85 126 108S169 161 197 123S238 57 262 81S303 111 350 48V170H50Z" fill="#c1d0cf"/><path d="M50 150C87 145 92 85 126 108S169 161 197 123S238 57 262 81S303 111 350 48" stroke="#436c70" strokeWidth="2"/><circle cx="262" cy="81" r="5" fill="#436c70"/><text x="50" y="204" fill="currentColor" fontSize="13" letterSpacing="2">PATTERNS BECOME PERSPECTIVE</text></>}
        {kind === 'learning' && <><rect x="80" y="51" width="154" height="130" rx="3" transform="rotate(-9 80 51)" fill="#b7b4d0"/><rect x="126" y="39" width="174" height="145" rx="3" transform="rotate(5 126 39)" fill="#f8f5f1" stroke="#65607b"/><path d="M148 79L258 89M147 94L218 101M144 139L254 150M143 154L219 162" stroke="#aca5b7" strokeWidth="3"/><circle cx="151" cy="117" r="7" fill="#75618a"/><path d="M169 118L250 125" stroke="#75618a" strokeWidth="4"/></>}
        {kind === 'warehouse' && <>{[[70,65],[260,65],[70,156],[260,156]].map(([x,y],i)=><g key={i}><path d={`M${x+35} ${y+10}L200 115`} stroke="#8b9c9d"/><rect x={x} y={y} width="70" height="36" rx="3" fill="#d8e2df" stroke="#66837e"/></g>)}<rect x="156" y="88" width="88" height="56" rx="4" fill="#395c57"/><path d="M173 106H227M173 119H211M173 132H221" stroke="#e4eae3"/></>}
        {kind === 'motor' && <><rect x="143" y="55" width="114" height="120" rx="7" fill="#b6c5b9" stroke="#466451"/><rect x="170" y="84" width="60" height="60" rx="5" fill="#405e4d"/>{[70,93,116,139,162].map(y=><path key={y} d={`M125 ${y}H143M257 ${y}H275`} stroke="#55705b" strokeWidth="4"/>)}<path d="M45 116H64L72 86L88 145L100 116H125M275 116H294L304 91L316 143L326 116H355" stroke="#55705b" strokeWidth="2"/><circle cx="200" cy="114" r="14" stroke="#dce5d8"/></>}
        {kind === 'vision' && <><path d="M85 80V49H119M281 49H315V80M315 153V184H281M119 184H85V153" stroke="#69605b" strokeWidth="2"/>{[[154,100,29],[225,126,34],[154,159,18]].map(([x,y,r],i)=><g key={i}><circle cx={x} cy={y} r={r} fill="#d6b69c"/><rect x={x-r-6} y={y-r-6} width={r*2+12} height={r*2+12} stroke="#785442" strokeDasharray="4 3"/></g>)}</>}
        {kind === 'folder' && <><path d="M94 69H164L182 89H307V179H94Z" fill="#cdbb99" stroke="#8b7858"/><path d="M94 105H321L302 179H94Z" fill="#e9dcc4" stroke="#8b7858"/><path d="M122 124H258M122 140H212M122 156H235" stroke="#ac9978" strokeWidth="3"/><circle cx="276" cy="75" r="22" fill="#55705b"/><path d="M267 75L273 81L285 67" stroke="#f6f3ed" strokeWidth="2"/></>}
      </svg>}
  </div>;
}

export function SmallIcon({name}: {name: string}) {
  const paths: Record<string, React.ReactNode> = {
    github: <><path d="M9 19c-4 1-4-2-6-2m12 5v-4c0-1 .1-2-.5-2.6 3.4-.4 7-1.7 7-7.5 0-1.7-.6-3-1.6-4.1.2-.4.7-2-.2-4.1 0 0-1.3-.4-4.3 1.6a15 15 0 0 0-7.8 0C4.6-.7 3.3-.3 3.3-.3c-.9 2.1-.4 3.7-.2 4.1C2.1 4.9 1.5 6.2 1.5 7.9c0 5.8 3.6 7.1 7 7.5-.5.5-.7 1.2-.7 2.1V22" transform="translate(1 1) scale(.9)"/></>,
    cricket: <><path d="m15 3 6 6-9 9-6-6 9-9ZM6 12l-4 4 6 6 4-4M17 5l-8 8"/><circle cx="19" cy="19" r="2"/></>,
    racing: <><path d="M4 21V3M4 4h7l3 3h7v10h-7l-3-3H4"/><path d="M8 4v10M14 7v10M18 7v10M4 9h7l3 3h7"/></>,
    gaming: <><path d="M7 7h10c3 0 5 10 3 12-2 1-4-4-5-4H9c-1 0-3 5-5 4C2 17 4 7 7 7Z"/><path d="M6 10v5M3.5 12.5h5M15 11h.01M18 14h.01"/></>,
    spark: <><path d="m12 2 2.5 7.5L22 12l-7.5 2.5L12 22l-2.5-7.5L2 12l7.5-2.5L12 2Z"/></>,
    pin: <><path d="M19 10c0 6-7 12-7 12S5 16 5 10a7 7 0 1 1 14 0Z"/><circle cx="12" cy="10" r="2.5"/></>,
    plus: <path d="M12 5v14M5 12h14"/>,
    close: <path d="m6 6 12 12M6 18 18 6"/>,
  };
  return <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.35" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{paths[name] ?? paths.spark}</svg>;
}
