// Hand-drawn SVG art for Sunny Hill Town. Everything here is original vector art.
import { palettes } from "./life-town-data.js?v=life-town-20261204-r1";

const pick = (list, i, fallback = 0) => list[Number.isInteger(i) && list[i] ? i : fallback];

export function charSVG(look = {}, mood = "") {
  const skin = pick(palettes.skin, look.skin), hair = pick(palettes.hair, look.hairColor), top = pick(palettes.cloth, look.top);
  const bottom = pick(palettes.cloth, look.bottomColor, 4), shoe = pick(palettes.cloth, look.shoes, 8), ink = "#3b2f45";
  const h = look.hair || "short";
  const back = {
    long: `<path d="M14 50Q14 18 50 17Q86 18 86 50L91 120Q50 134 9 120Z" fill="${hair}"/>`,
    bob: `<path d="M13 52Q13 17 50 16Q87 17 87 52L88 88Q50 98 12 88Z" fill="${hair}"/>`,
    pigtails: `<circle cx="10" cy="72" r="14" fill="${hair}"/><circle cx="90" cy="72" r="14" fill="${hair}"/><circle cx="17" cy="62" r="4" fill="#ff6f9c"/><circle cx="83" cy="62" r="4" fill="#ff6f9c"/>`,
    braid: `<circle cx="82" cy="80" r="10" fill="${hair}"/><circle cx="86" cy="97" r="9" fill="${hair}"/><circle cx="88" cy="112" r="8" fill="${hair}"/><circle cx="89" cy="124" r="4" fill="#ff6f9c"/>`,
    pony: `<ellipse cx="86" cy="66" rx="11" ry="25" transform="rotate(-14 86 66)" fill="${hair}"/>`,
    bun: `<circle cx="50" cy="15" r="14" fill="${hair}"/>`,
  }[h] || "";
  const bangs = `<path d="M17 57Q14 21 50 19Q86 21 83 57Q79 38 66 33Q57 45 40 40Q26 43 17 57Z" fill="${hair}"/>`;
  const front = {
    short: `<path d="M17 53Q16 18 50 18Q84 18 83 53Q78 31 50 30Q22 31 17 53Z" fill="${hair}"/>`,
    bald: `<ellipse cx="19" cy="52" rx="6" ry="11" fill="${hair}"/><ellipse cx="81" cy="52" rx="6" ry="11" fill="${hair}"/>`,
    tuft: `<path d="M45 23Q47 7 57 11Q62 15 55 18Q51 19 53 24Z" fill="${hair}"/>`,
    curly: [[21, 47], [26, 33], [37, 24], [50, 20], [63, 24], [74, 33], [79, 47]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="11" fill="${hair}"/>`).join(""),
    spiky: `<path d="M17 52L19 28L30 33L33 13L44 27L52 8L59 27L69 13L71 33L81 28L83 52Q72 36 50 34Q28 36 17 52Z" fill="${hair}"/>`,
  }[h] ?? bangs;
  const bottomKind = look.bottom || "pants";
  const legColour = bottomKind === "pants" ? bottom : skin;
  const legs = `<rect x="37" y="126" width="11" height="34" rx="5.5" fill="${legColour}"/><rect x="52" y="126" width="11" height="34" rx="5.5" fill="${legColour}"/>${bottomKind === "shorts" ? `<rect x="35" y="124" width="30" height="16" rx="6" fill="${bottom}"/><rect x="49" y="128" width="2" height="12" fill="#0002"/>` : ""}`;
  const lower = bottomKind === "skirt" ? `<path d="M30 116H70L80 145Q50 152 20 145Z" fill="${bottom}"/>` : bottomKind === "pants" ? `<rect x="33" y="116" width="34" height="18" rx="7" fill="${bottom}"/>` : "";
  const chef = look.wear?.head === "chefhat" ? `<path d="M28 27Q19 8 35 9Q40-4 53 3Q66-4 71 10Q85 12 72 27Z" fill="#fff" stroke="#e3e3ea" stroke-width="2"/><rect x="29" y="23" width="42" height="9" rx="3" fill="#fff" stroke="#e3e3ea" stroke-width="2"/>` : "";
  return `<svg class="ltown-char-svg" viewBox="0 -8 100 178" aria-hidden="true">${back}${legs}<ellipse cx="42" cy="161" rx="9" ry="5" fill="${shoe}" stroke="#0002"/><ellipse cx="58" cy="161" rx="9" ry="5" fill="${shoe}" stroke="#0002"/><rect x="19" y="94" width="11" height="33" rx="5.5" fill="${top}" transform="rotate(9 24 94)"/><rect x="70" y="94" width="11" height="33" rx="5.5" fill="${top}" transform="rotate(-9 76 94)"/><circle cx="20" cy="128" r="6" fill="${skin}"/><circle cx="80" cy="128" r="6" fill="${skin}"/>${lower}<rect x="29" y="89" width="42" height="34" rx="14" fill="${top}"/><path d="M42 90Q50 98 58 90" stroke="#0002" stroke-width="2" fill="none"/><rect x="45" y="82" width="10" height="9" fill="${skin}"/><circle cx="17" cy="59" r="6" fill="${skin}"/><circle cx="83" cy="59" r="6" fill="${skin}"/><circle cx="50" cy="55" r="33" fill="${skin}"/>${faceSVG(mood, ink)}${front}${chef}</svg>`;
}

// Faces for feelings: happy (default), joy, sad, sleepy, sick, hungry, yuck, chew, wow.
function faceSVG(mood, ink) {
  const line = (d, w = 2.8) => `<path d="${d}" stroke="${ink}" stroke-width="${w}" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`;
  const dots = `<ellipse cx="39" cy="61" rx="4.3" ry="5.2" fill="${ink}"/><ellipse cx="61" cy="61" rx="4.3" ry="5.2" fill="${ink}"/><circle cx="40.6" cy="59" r="1.6" fill="#fff"/><circle cx="62.6" cy="59" r="1.6" fill="#fff"/>`;
  const cheeks = (c = "#ff8fa6", o = ".55") => `<ellipse cx="30" cy="70" rx="5" ry="3" fill="${c}" opacity="${o}"/><ellipse cx="70" cy="70" rx="5" ry="3" fill="${c}" opacity="${o}"/>`;
  const happyEyes = line("M34 62Q39 55 44 62M56 62Q61 55 66 62", 3);
  switch (mood) {
    case "joy": return happyEyes + cheeks("#ff6f8f", ".75") + `<path d="M41 70Q50 84 59 70Z" fill="#c2405a"/><path d="M45 75Q50 80 55 75" fill="#ff8fa6"/>`;
    case "chew": return happyEyes + cheeks() + `<ellipse class="ltown-chew" cx="50" cy="74" rx="5.5" ry="3" fill="#c2405a"/>`;
    case "sad": return dots + line("M33 52L43 50M67 52L57 50", 2.4) + cheeks() + `<path d="M35 67q-2.6 6 0 8q2.6-2 0-8z" fill="#58b7e8"/>` + line("M44 77Q50 71 56 77");
    case "sleepy": return line("M34 61Q39 65 44 61M56 61Q61 65 66 61", 3) + cheeks() + `<ellipse cx="50" cy="75" rx="3" ry="3.6" fill="#c2405a"/>`;
    case "sick": return `<ellipse cx="39" cy="62" rx="4.3" ry="2.6" fill="${ink}"/><ellipse cx="61" cy="62" rx="4.3" ry="2.6" fill="${ink}"/>` + cheeks("#9ad47a", ".8") + line("M42 75q2-3 4 0t4 0t4 0t4 0", 2.4) + `<path d="M77 38q-3.5 7 0 9q3.5-2 0-9z" fill="#9fe0ff"/>`;
    case "hungry": return dots + cheeks() + `<ellipse cx="50" cy="74" rx="4.6" ry="5.2" fill="#c2405a"/><path d="M57 76q1 5 -1 7" stroke="#9fe0ff" stroke-width="2" fill="none" stroke-linecap="round"/>`;
    case "yuck": return line("M35 57L43 61L35 65M65 57L57 61L65 65", 2.6) + cheeks() + line("M42 72Q50 70 58 72", 2.4) + `<path d="M46.5 72.5q3.5 8 7 0" fill="#ff7b93"/>`;
    case "wow": return `<circle cx="39" cy="61" r="5.6" fill="${ink}"/><circle cx="61" cy="61" r="5.6" fill="${ink}"/><circle cx="41" cy="59" r="2" fill="#fff"/><circle cx="63" cy="59" r="2" fill="#fff"/>` + cheeks() + `<ellipse cx="50" cy="75" rx="3.4" ry="4" fill="#c2405a"/>`;
    default: return dots + cheeks() + line("M44 72Q50 78 56 72", 2.6);
  }
}

const svg = (body, defs = "") => `<svg class="ltown-bg" viewBox="0 0 1600 900" preserveAspectRatio="none" aria-hidden="true"><defs>${defs}</defs>${body}</svg>`;
const sky = (id) => `<linearGradient id="${id}" x2="0" y2="1"><stop stop-color="#a9e2ff"/><stop offset="1" stop-color="#eefaff"/></linearGradient>`;
const clouds = `<g fill="#fff" opacity=".92"><ellipse cx="300" cy="120" rx="90" ry="34"/><ellipse cx="360" cy="100" rx="60" ry="36"/><ellipse cx="900" cy="80" rx="80" ry="28"/><ellipse cx="950" cy="64" rx="50" ry="30"/></g>`;
const boards = (y, color) => `<g stroke="${color}" stroke-width="4">${[0, 1, 2].map((i) => `<path d="M0 ${y + 70 + i * 80}H1600"/>`).join("")}</g>`;
const checker = (id, a, b) => `<pattern id="${id}" width="160" height="160" patternUnits="userSpaceOnUse"><rect width="160" height="160" fill="${a}"/><rect width="80" height="80" fill="${b}"/><rect x="80" y="80" width="80" height="80" fill="${b}"/></pattern>`;

const scenes = {
  home: () => svg(`<rect width="1600" height="620" fill="#fff1e4"/><rect width="1600" height="620" fill="url(#hdots)"/><rect y="604" width="1600" height="18" fill="#fff"/><rect y="620" width="1600" height="280" fill="#e8b88a"/>${boards(620, "#d9a574")}
    <rect x="640" y="100" width="330" height="270" rx="16" fill="#fff"/><rect x="658" y="118" width="294" height="234" rx="8" fill="#bfe8ff"/><circle cx="890" cy="170" r="34" fill="#ffe27a"/><path d="M805 118V352M658 235H952" stroke="#fff" stroke-width="12"/><path d="M625 90Q660 240 615 395L690 395Q650 240 700 90Z" fill="#ff9fb8"/><path d="M985 90Q950 240 995 395L920 395Q960 240 910 90Z" fill="#ff9fb8"/><rect x="610" y="78" width="390" height="18" rx="9" fill="#c98b5a"/>
    <rect x="1030" y="150" width="130" height="110" rx="10" fill="#fff" stroke="#f4a6b8" stroke-width="10"/><path d="M1095 228Q1060 200 1072 182Q1086 168 1095 186Q1104 168 1118 182Q1130 200 1095 228Z" fill="#ff7c9c"/>
    <ellipse cx="1232" cy="182" rx="40" ry="66" fill="#dff4ff" stroke="#f2b8c6" stroke-width="10"/><path d="M1212 150Q1222 132 1236 128" stroke="#fff" stroke-width="7" stroke-linecap="round" fill="none"/>
    <rect x="88" y="380" width="44" height="330" rx="20" fill="#f7a8c0"/><rect x="500" y="490" width="36" height="220" rx="16" fill="#f7a8c0"/><rect x="110" y="520" width="420" height="74" rx="22" fill="#fff"/><rect x="250" y="508" width="282" height="108" rx="28" fill="#ffb3c7"/><path d="M270 540H520M270 575H520" stroke="#fff" stroke-width="6" opacity=".7"/><ellipse cx="198" cy="512" rx="72" ry="32" fill="#fff" stroke="#ffd5e1" stroke-width="5"/><rect x="120" y="590" width="20" height="120" fill="#e690aa"/><rect x="505" y="590" width="20" height="120" fill="#e690aa"/>
    <ellipse cx="584" cy="626" rx="38" ry="11" fill="#c98b5a"/><rect x="578" y="380" width="12" height="246" fill="#c98b5a"/><path d="M538 392H630L606 318H562Z" fill="#ffd36e" stroke="#e8b54a" stroke-width="4"/>
    <rect x="566" y="648" width="166" height="112" rx="16" fill="#8fd3ff"/><rect x="556" y="636" width="186" height="24" rx="10" fill="#5fb7ea"/><text x="649" y="725" font-size="48" text-anchor="middle">⭐</text>
    <rect x="800" y="584" width="340" height="26" rx="10" fill="#b9774a"/><rect x="830" y="608" width="22" height="150" fill="#9a6038"/><rect x="1090" y="608" width="22" height="150" fill="#9a6038"/>
    <rect x="1298" y="248" width="222" height="518" rx="28" fill="#f4fbff" stroke="#cfe3ef" stroke-width="6"/><path d="M1300 432H1518" stroke="#cfe3ef" stroke-width="6"/><rect x="1328" y="300" width="13" height="90" rx="6" fill="#9db6c6"/><rect x="1328" y="462" width="13" height="120" rx="6" fill="#9db6c6"/><circle cx="1450" cy="320" r="14" fill="#ff8fa3"/><circle cx="1480" cy="360" r="11" fill="#7fd8a6"/>`,
    `<pattern id="hdots" width="70" height="70" patternUnits="userSpaceOnUse"><circle cx="35" cy="35" r="5" fill="#ffd9c2"/></pattern>`),
  bakery: () => svg(`<rect width="1600" height="640" fill="#fff4d8"/><rect width="1600" height="640" fill="url(#bstripe)"/><rect y="640" width="1600" height="260" fill="url(#bcheck)"/>
    <g>${Array.from({ length: 16 }, (_, i) => `<path d="M${i * 100} 0L${i * 100 + 50} 70L${i * 100 + 100} 0Z" fill="${["#ff8fa3", "#ffd36e", "#7fd8a6", "#6cc4f0"][i % 4]}"/>`).join("")}</g>
    <rect x="304" y="108" width="400" height="216" rx="16" fill="#2f5d50" stroke="#b9774a" stroke-width="12"/><text x="504" y="175" font-size="52" font-weight="700" fill="#fff" text-anchor="middle" font-family="Georgia,serif">MENU</text><text x="504" y="230" font-size="30" fill="#ffe9a8" text-anchor="middle">cake · bread · cookies</text><text x="504" y="275" font-size="30" fill="#ffe9a8" text-anchor="middle">milk · tea · juice</text>
    <rect x="68" y="360" width="236" height="398" rx="22" fill="#c9ccd6"/><rect x="96" y="420" width="180" height="20" rx="8" fill="#9ea3b3"/><circle cx="120" cy="395" r="12" fill="#6b7080"/><circle cx="160" cy="395" r="12" fill="#6b7080"/><rect x="96" y="500" width="180" height="140" rx="16" fill="#ff9e57" stroke="#6b7080" stroke-width="8"/><path d="M120 600Q186 540 252 600" stroke="#ffd36e" stroke-width="10" fill="none"/>
    <rect x="380" y="558" width="680" height="32" rx="12" fill="#e0a46d"/><rect x="396" y="588" width="648" height="182" fill="#f6c48f"/><rect x="430" y="602" width="580" height="148" rx="18" fill="#eaf8ff" stroke="#fff" stroke-width="8"/>
    <text x="510" y="700" font-size="66" text-anchor="middle">🍰</text><text x="630" y="700" font-size="66" text-anchor="middle">🧁</text><text x="750" y="700" font-size="66" text-anchor="middle">🥐</text><text x="870" y="700" font-size="66" text-anchor="middle">🍩</text><text x="970" y="700" font-size="56" text-anchor="middle">🍪</text>
    <rect x="918" y="398" width="114" height="162" rx="16" fill="#6b4a3a"/><rect x="935" y="420" width="80" height="40" rx="8" fill="#9de0ff"/><rect x="965" y="470" width="20" height="30" fill="#3b2a22"/><rect x="950" y="510" width="50" height="40" rx="6" fill="#fff"/>
    <rect x="1180" y="598" width="330" height="26" rx="12" fill="#b9774a"/><rect x="1335" y="622" width="22" height="140" fill="#9a6038"/><ellipse cx="1346" cy="762" rx="80" ry="14" fill="#9a6038"/>`,
    `<pattern id="bstripe" width="100" height="10" patternUnits="userSpaceOnUse"><rect width="50" height="10" fill="#ffe9b8"/></pattern>${checker("bcheck", "#fff", "#f7d9b5")}`),
  market: () => svg(`<rect width="1600" height="640" fill="#eaf8ef"/><rect y="640" width="1600" height="260" fill="#dfe8ee"/><g stroke="#c8d6df" stroke-width="4">${[1, 2, 3, 4, 5, 6, 7].map((i) => `<path d="M${i * 200} 640V900"/>`).join("")}<path d="M0 760H1600"/></g>
    <rect x="736" y="44" width="480" height="118" rx="24" fill="#ffcf5c" stroke="#fff" stroke-width="8"/><text x="976" y="122" font-size="54" font-weight="800" fill="#7a4a12" text-anchor="middle" font-family="Georgia,serif">SUNNY MARKET</text>
    <g>${Array.from({ length: 8 }, (_, i) => `<rect x="${80 + i * 76}" y="172" width="76" height="46" fill="${i % 2 ? "#fff" : "#4fc3a1"}"/>`).join("")}</g>
    <rect x="80" y="216" width="608" height="490" rx="12" fill="#c98b5a"/><rect x="100" y="236" width="568" height="450" fill="#f8e2c8"/>${[340, 480, 620].map((y) => `<rect x="96" y="${y}" width="576" height="18" fill="#a86d43"/>`).join("")}
    <text x="384" y="330" font-size="72" text-anchor="middle" letter-spacing="10">🍎🍌🍊🍇🥕</text><text x="384" y="470" font-size="72" text-anchor="middle" letter-spacing="10">🍞🧀🥛🍪🍰</text><text x="384" y="610" font-size="72" text-anchor="middle" letter-spacing="10">🧸⚽🎈🪁🎀</text>
    <rect x="880" y="538" width="532" height="32" rx="12" fill="#4fc3a1"/><rect x="896" y="568" width="500" height="202" fill="#8ee0c4"/><path d="M920 600H1372M920 650H1372" stroke="#fff" stroke-width="6" opacity=".6"/>
    <rect x="1190" y="428" width="150" height="112" rx="14" fill="#7a8db3"/><rect x="1210" y="444" width="110" height="38" rx="6" fill="#c8f7d6"/><text x="1265" y="474" font-size="28" font-weight="700" text-anchor="middle" fill="#2c6b4b">$ 0.00</text><g fill="#dfe6f5">${[0, 1, 2].map((i) => `<rect x="${1212 + i * 38}" y="494" width="28" height="16" rx="4"/>`).join("")}</g>`),
  school: () => svg(`<rect width="1600" height="640" fill="#eaf1ff"/><rect y="640" width="1600" height="260" fill="#d9b083"/>${boards(640, "#c49768")}
    <path d="M1280 560A160 160 0 0 1 1600 560" fill="none" stroke="#ff8fa3" stroke-width="18" opacity=".35"/>
    <rect x="400" y="88" width="800" height="334" rx="20" fill="#2e6b52" stroke="#b9774a" stroke-width="16"/><rect x="420" y="420" width="760" height="14" rx="6" fill="#9a6038"/><rect x="470" y="410" width="40" height="10" rx="3" fill="#fff"/>
    <rect x="32" y="160" width="256" height="400" rx="12" fill="#c98b5a"/>${[280, 400, 520].map((y) => `<rect x="40" y="${y}" width="240" height="14" fill="#9a6038"/>`).join("")}${[0, 1, 2].map((row) => Array.from({ length: 6 }, (_, i) => `<rect x="${52 + i * 36}" y="${190 + row * 120}" width="28" height="${82 - (i % 3) * 8}" rx="4" fill="${["#ff8fa3", "#6cc4f0", "#ffd36e", "#7fd8a6", "#9b8cf2", "#ffb347"][(i + row) % 6]}" transform="translate(0 ${(i % 3) * 8})"/>`).join("")).join("")}
    <circle cx="1384" cy="158" r="62" fill="#fff" stroke="#ff8fa3" stroke-width="10"/><path d="M1384 158V114M1384 158H1416" stroke="#3b2f45" stroke-width="7" stroke-linecap="round"/><circle cx="1384" cy="158" r="6" fill="#3b2f45"/>
    <g font-size="44" font-weight="800" text-anchor="middle" font-family="Georgia,serif">${["A", "B", "C", "D", "E"].map((l, i) => `<rect x="${430 + i * 150}" y="470" width="70" height="80" rx="10" fill="${["#ff8fa3", "#ffd36e", "#7fd8a6", "#6cc4f0", "#9b8cf2"][i]}"/><text x="${465 + i * 150}" y="526" fill="#fff">${l}</text>`).join("")}</g>
    <rect x="136" y="638" width="334" height="26" rx="10" fill="#ffcf5c"/><rect x="160" y="662" width="18" height="110" fill="#c98b5a"/><rect x="430" y="662" width="18" height="110" fill="#c98b5a"/>
    <rect x="556" y="638" width="334" height="26" rx="10" fill="#7fd8a6"/><rect x="580" y="662" width="18" height="110" fill="#c98b5a"/><rect x="850" y="662" width="18" height="110" fill="#c98b5a"/>
    <rect x="1238" y="578" width="324" height="28" rx="10" fill="#b9774a"/><rect x="1258" y="604" width="284" height="154" fill="#d59a6a"/><rect x="1300" y="630" width="200" height="22" rx="6" fill="#c3875a"/>`),
  park: () => svg(`<rect width="1600" height="900" fill="url(#psky)"/><circle cx="1460" cy="110" r="66" fill="#ffe27a"/>${clouds}<path d="M0 560Q300 450 600 540T1200 520T1600 540V900H0Z" fill="#a8e6a8"/><rect y="600" width="1600" height="300" fill="#8fd694"/>
    <rect x="182" y="330" width="50" height="250" rx="10" fill="#9a6b45"/><circle cx="206" cy="230" r="130" fill="#5cbf6f"/><circle cx="120" cy="300" r="92" fill="#4fb062"/><circle cx="295" cy="300" r="92" fill="#4fb062"/><g fill="#ef5b5b"><circle cx="150" cy="230" r="15"/><circle cx="260" cy="190" r="15"/><circle cx="230" cy="300" r="15"/><circle cx="110" cy="320" r="13"/></g>
    <rect x="440" y="506" width="262" height="18" rx="8" fill="#c98b5a"/><rect x="440" y="556" width="262" height="24" rx="8" fill="#c98b5a"/><rect x="460" y="578" width="16" height="50" fill="#8a5a38"/><rect x="666" y="578" width="16" height="50" fill="#8a5a38"/>
    <path d="M1090 650L1140 300M1340 650L1290 300" stroke="#ff8fa3" stroke-width="18" stroke-linecap="round"/><rect x="1110" y="290" width="210" height="22" rx="10" fill="#ff8fa3"/><path d="M1180 312V560M1250 312V560" stroke="#8a5a38" stroke-width="5"/><rect x="1166" y="556" width="98" height="18" rx="6" fill="#6cc4f0"/>
    <ellipse cx="800" cy="742" rx="212" ry="82" fill="#7fd0f0" stroke="#fff" stroke-width="10"/><ellipse cx="720" cy="730" rx="34" ry="14" fill="#5cbf6f"/><ellipse cx="880" cy="770" rx="30" ry="12" fill="#5cbf6f"/>
    <path d="M1420 470Q1480 420 1570 470Z" fill="#ff8fa3"/><rect x="1493" y="470" width="6" height="90" fill="#8a5a38"/><rect x="1400" y="556" width="172" height="110" rx="16" fill="#ffd1e1"/><text x="1486" y="630" font-size="54" text-anchor="middle">🍦</text><circle cx="1430" cy="680" r="20" fill="#3b2f45"/><circle cx="1540" cy="680" r="20" fill="#3b2f45"/>
    <g>${[[90, 660], [380, 860], [1000, 640], [1250, 860], [560, 690], [1540, 760]].map(([x, y], i) => `<circle cx="${x}" cy="${y}" r="13" fill="${["#ff8fa3", "#ffd36e", "#fff", "#c77dff"][i % 4]}"/><circle cx="${x}" cy="${y}" r="5" fill="#ffb347"/>`).join("")}</g>`, sky("psky")),
  clinic: () => svg(`<rect width="1600" height="620" fill="#eefcff"/><rect y="620" width="1600" height="280" fill="#dff1f5"/><g stroke="#c6e3ea" stroke-width="4">${[1, 2, 3, 4, 5, 6, 7].map((i) => `<path d="M${i * 200} 620V900"/>`).join("")}</g><rect y="604" width="1600" height="16" fill="#9fd8e8"/>
    <rect x="118" y="428" width="40" height="230" rx="16" fill="#6cc4f0"/><rect x="140" y="558" width="500" height="34" rx="10" fill="#9fd8e8"/><rect x="150" y="514" width="480" height="54" rx="20" fill="#fff"/><rect x="330" y="506" width="300" height="74" rx="20" fill="#7fc8f8"/><ellipse cx="222" cy="512" rx="62" ry="28" fill="#fff" stroke="#d5eef7" stroke-width="5"/><rect x="170" y="590" width="16" height="70" fill="#6ca9bd"/><rect x="600" y="590" width="16" height="70" fill="#6ca9bd"/><circle cx="178" cy="666" r="12" fill="#3b2f45"/><circle cx="608" cy="666" r="12" fill="#3b2f45"/>
    <rect x="752" y="108" width="240" height="288" rx="10" fill="#fff" stroke="#d7e3ea" stroke-width="6"/><g font-family="Arial" font-weight="700" text-anchor="middle" fill="#3b2f45"><text x="872" y="196" font-size="78">E</text><text x="872" y="270" font-size="52">F P</text><text x="872" y="326" font-size="36">T O Z</text><text x="872" y="370" font-size="24">L P E D</text></g>
    <rect x="1208" y="238" width="294" height="404" rx="20" fill="#fff" stroke="#cde3ea" stroke-width="6"/><path d="M1355 240V640" stroke="#cde3ea" stroke-width="6"/><rect x="1265" y="330" width="34" height="100" rx="6" fill="#ef5b5b"/><rect x="1232" y="363" width="100" height="34" rx="6" fill="#ef5b5b"/><rect x="1420" y="330" width="34" height="100" rx="6" fill="#ef5b5b"/><rect x="1387" y="363" width="100" height="34" rx="6" fill="#ef5b5b"/><circle cx="1330" cy="520" r="9" fill="#9db6c6"/><circle cx="1380" cy="520" r="9" fill="#9db6c6"/>
    <rect x="1030" y="520" width="90" height="90" rx="14" fill="#ffd1e1"/><path d="M1075 520Q1040 440 1075 400Q1110 440 1075 520" fill="#5cbf6f"/>`),
  salon: () => svg(`<rect width="1600" height="620" fill="#fdeaf6"/><rect width="1600" height="620" fill="url(#sstar)"/><rect y="620" width="1600" height="280" fill="url(#scheck)"/>
    <ellipse cx="496" cy="272" rx="172" ry="162" fill="#dff4ff" stroke="#ffd36e" stroke-width="18"/><path d="M420 190Q450 140 510 128" stroke="#fff" stroke-width="12" stroke-linecap="round" fill="none"/>${Array.from({ length: 10 }, (_, i) => { const a = (i / 10) * Math.PI * 2; return `<circle cx="${496 + Math.cos(a) * 190}" cy="${272 + Math.sin(a) * 180}" r="11" fill="#fff8c4"/>`; }).join("")}
    <rect x="418" y="430" width="164" height="150" rx="34" fill="#c77dff"/><rect x="396" y="556" width="208" height="44" rx="18" fill="#b25cf0"/><rect x="488" y="598" width="24" height="112" fill="#9aa1b8"/><ellipse cx="500" cy="716" rx="86" ry="16" fill="#9aa1b8"/>
    <rect x="928" y="296" width="576" height="20" rx="8" fill="#f2b8c6"/><rect x="928" y="466" width="576" height="20" rx="8" fill="#f2b8c6"/>
    ${[[970, "#ff8fa3"], [1060, "#9b8cf2"], [1150, "#6cc4f0"], [1250, "#ffd36e"], [1350, "#7fd8a6"], [1440, "#ff8fc4"]].map(([x, c], i) => `<rect x="${x}" y="${i % 2 ? 216 : 230}" width="44" height="${i % 2 ? 80 : 66}" rx="12" fill="${c}"/><rect x="${x + 14}" y="${i % 2 ? 200 : 214}" width="16" height="18" rx="4" fill="#fff"/>`).join("")}
    ${[[1000, "#c77dff"], [1120, "#ffb347"], [1240, "#ef5b5b"], [1380, "#6cc4f0"]].map(([x, c]) => `<circle cx="${x}" cy="436" r="30" fill="${c}"/><rect x="${x - 8}" y="392" width="16" height="22" fill="#fff"/>`).join("")}
    <text x="1216" y="110" font-size="64" font-weight="800" fill="#b25cf0" text-anchor="middle" font-family="Georgia,serif">★ Star Salon ★</text>`,
    `<pattern id="sstar" width="120" height="120" patternUnits="userSpaceOnUse"><text x="30" y="60" font-size="26" fill="#f7c6e6">★</text></pattern>${checker("scheck", "#fff", "#f0d9ff")}`),
  farm: () => svg(`<rect width="1600" height="900" fill="url(#fsky)"/><circle cx="160" cy="110" r="60" fill="#ffe27a"/>${clouds}<path d="M0 520Q400 420 800 500T1600 470V900H0Z" fill="#b9e8a0"/><rect y="560" width="1600" height="340" fill="#9bd77f"/>
    <path d="M1040 340L1280 188L1520 340Z" fill="#9b2f2c"/><rect x="1070" y="330" width="420" height="322" fill="#d9534f"/><rect x="1210" y="470" width="140" height="182" fill="#fff"/><path d="M1210 470L1350 652M1350 470L1210 652" stroke="#d9534f" stroke-width="10"/><rect x="1240" y="370" width="80" height="60" fill="#fff"/><rect x="1252" y="382" width="56" height="36" fill="#ffd36e"/>
    <g fill="#f4e1c1" stroke="#d2b48c" stroke-width="3">${Array.from({ length: 10 }, (_, i) => `<rect x="${20 + i * 100}" y="520" width="20" height="100" rx="4"/>`).join("")}<rect x="0" y="540" width="1010" height="14"/><rect x="0" y="585" width="1010" height="14"/></g>
    <rect x="148" y="688" width="504" height="152" rx="22" fill="#9a6b45"/>${[0, 1, 2].map((r) => Array.from({ length: 7 }, (_, i) => `<path d="M${190 + i * 68} ${735 + r * 40}q-8 -24 0 -30q8 6 0 30" fill="#5cbf6f"/>`).join("")).join("")}
    <ellipse cx="900" cy="640" rx="60" ry="40" fill="#f2cf63"/><path d="M850 640H950M870 620H930" stroke="#d9ad3a" stroke-width="5"/>`, sky("fsky")),
};

export function sceneSVG(id) { return (scenes[id] || scenes.home)(); }

function houseSVG(loc) {
  return `<svg viewBox="0 0 120 110" aria-hidden="true"><ellipse cx="60" cy="104" rx="52" ry="6" fill="#0001"/><rect x="18" y="46" width="84" height="58" rx="6" fill="${loc.wall}" stroke="#0001" stroke-width="2"/><path d="M6 52L60 8L114 52Z" fill="${loc.roof}" stroke="#fff" stroke-width="4" stroke-linejoin="round"/><rect x="50" y="72" width="20" height="32" rx="4" fill="${loc.roof}" opacity=".8"/><rect x="26" y="62" width="18" height="16" rx="3" fill="#bfe8ff"/><rect x="76" y="62" width="18" height="16" rx="3" fill="#bfe8ff"/><text x="60" y="44" font-size="22" text-anchor="middle">${loc.emoji}</text></svg>`;
}

export function mapHTML(locations, unlocked, current, esc) {
  const ground = `<svg class="ltown-map-bg" viewBox="0 0 1600 900" preserveAspectRatio="none" aria-hidden="true"><defs><linearGradient id="mgrass" x2="0" y2="1"><stop stop-color="#bff0b0"/><stop offset="1" stop-color="#93d98a"/></linearGradient></defs><rect width="1600" height="900" fill="url(#mgrass)"/>
    <path d="M1600 760Q1300 700 1150 820T700 900H1600Z" fill="#8fd3f5"/><path d="M0 430Q400 380 800 440T1600 420" stroke="#f3e2c4" stroke-width="70" fill="none" stroke-linecap="round"/><path d="M0 430Q400 380 800 440T1600 420" stroke="#fff" stroke-width="6" stroke-dasharray="30 26" fill="none"/>
    <path d="M760 0Q720 300 820 440T760 900" stroke="#f3e2c4" stroke-width="60" fill="none"/><path d="M300 420Q330 560 260 720" stroke="#f3e2c4" stroke-width="46" fill="none"/><path d="M1200 430Q1180 560 1260 700" stroke="#f3e2c4" stroke-width="46" fill="none"/>
    ${[[120, 120], [620, 120], [1040, 130], [1420, 520], [560, 780], [980, 600], [200, 520], [1500, 860]].map(([x, y]) => `<circle cx="${x}" cy="${y + 30}" r="10" fill="#0001"/><rect x="${x - 7}" y="${y}" width="14" height="34" fill="#9a6b45"/><circle cx="${x}" cy="${y - 10}" r="34" fill="#5cbf6f"/>`).join("")}
    ${[[420, 250], [940, 300], [1300, 600], [120, 820], [640, 640]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="9" fill="#ff8fa3"/><circle cx="${x + 22}" cy="${y + 8}" r="9" fill="#ffd36e"/><circle cx="${x + 8}" cy="${y + 24}" r="9" fill="#fff"/>`).join("")}</svg>`;
  const buildings = locations.map((loc) => {
    const open = unlocked(loc);
    return `<button class="ltown-building ${open ? "" : "locked"} ${current === loc.id ? "here" : ""}" style="left:${loc.map.x}%;top:${loc.map.y}%" data-action="ltown-go" data-loc="${loc.id}" aria-label="${esc(loc.en)}${open ? "" : ", chưa mở"}">${houseSVG(loc)}<b>${esc(loc.en)}</b><small>${open ? esc(loc.vi) : `🔒 Chương ${loc.chapter + 1}`}</small></button>`;
  }).join("");
  return `<div class="ltown-map">${ground}${buildings}</div>`;
}
