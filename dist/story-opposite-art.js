// Original scalable illustrated flashcards; words stay outside the picture.
export function oppositeArt(kind, pairId = "") {
  const base = (body, bg = "#dff6fc") =>
    `<svg viewBox="0 0 240 200" role="img" aria-label="Tranh minh họa"><rect width="240" height="200" rx="22" fill="${bg}"/>${body}</svg>`;
  const face = (happy = true, x = 120, y = 70) =>
    `<circle cx="${x}" cy="${y}" r="29" fill="#ffd6ae"/><path d="M${x - 28} ${y - 7}q0-37 30-28 28-5 28 27-19-3-27-15-7 14-31 16" fill="#704a42"/><circle cx="${x - 10}" cy="${y}" r="3" fill="#35445f"/><circle cx="${x + 10}" cy="${y}" r="3" fill="#35445f"/><path d="M${x - 10} ${y + 13}q10 ${happy ? 12 : -12} 20 0" stroke="#b86c78" stroke-width="3" fill="none" stroke-linecap="round"/>`;
  const person = (happy = true) =>
    `${face(happy)}<path d="M91 100h58l12 51H79Z" fill="#9563de"/><path d="m95 150-5 30m55-30 5 30" stroke="#335879" stroke-width="13" stroke-linecap="round"/>`;

  const little = (x, y, c = "#9766d7", scale = 1) =>
    `<g transform="translate(${x} ${y}) scale(${scale})"><circle cy="-22" r="13" fill="#ffd4ae"/><path d="M-12-10h24l7 35h-38Z" fill="${c}"/><path d="m-9 25-5 25m23-25 5 25" stroke="#455d85" stroke-width="7" stroke-linecap="round"/></g>`;
  if (kind === "short" && pairId === "opposite-8")
    return base(
      '<g transform="translate(62 115) rotate(-18)"><path d="M0 0h75v22H0Z" fill="#ffd45b" stroke="#bc934c"/><path d="m75 0 25 11-25 11Z" fill="#e8c6a3"/><path d="m91 7 9 4-9 4Z" fill="#515870"/></g>',
    );
  if (["wide", "narrow"].includes(kind)) {
    const left = kind === "wide" ? 30 : 90,
      right = kind === "wide" ? 210 : 150;
    return base(
      `<path d="M${left} 25h${right - left}v155H${left}Z" fill="#a8bbc9"/><path d="M120 30v28m0 20v28m0 20v28" stroke="#fff8c8" stroke-width="6"/><path d="M${left - 8} 20v165m${right + 8}-165v165" stroke="#64b982" stroke-width="12"/>`,
    );
  }
  if (["heavy", "light", "hard", "soft"].includes(kind))
    return base(
      kind === "light"
        ? '<path d="M76 157q15-102 86-121 21 42-16 78-24 23-70 43Z" fill="#d7c7f5" stroke="#957ac7" stroke-width="3"/><path d="m69 171 90-121m-51 67-13-24m31 1 13 15" stroke="#957ac7" stroke-width="3" fill="none"/>'
        : kind === "soft"
          ? '<rect x="44" y="57" width="152" height="94" rx="27" fill="#f3aaca" stroke="#d37da9" stroke-width="3"/><path d="M62 72q24 15 0 65m116-65q-24 15 0 65" fill="none" stroke="#ffd7e8" stroke-width="4"/>'
          : '<path d="m51 137 9-64 44-36 58 13 35 69-35 42H81Z" fill="#8b99b0" stroke="#5c6e88" stroke-width="4"/><path d="m60 73 61 13 41-36m-41 36 40 76" stroke="#b2bdd1" stroke-width="5" fill="none"/>',
    );
  if (["high", "low"].includes(kind)) {
    const y = kind === "high" ? 46 : 120;
    return base(
      `<path d="M15 180h210" stroke="#6bc887" stroke-width="14"/><ellipse cx="120" cy="${y}" rx="32" ry="39" fill="#f58bb5" stroke="#d56ca1" stroke-width="3"/><path d="m114 ${y + 36} 12 0-6 11Z" fill="#d56ca1"/><path d="M120 ${y + 46}q-16 12 2 ${175 - y - 46}" stroke="#a882ac" stroke-width="2" fill="none"/>`,
    );
  }
  if (["above", "below"].includes(kind))
    return base(
      `<path d="M40 103h160v16H40Zm15 16h12v57H55Zm118 0h12v57h-12Z" fill="#bc8759"/><circle cx="120" cy="${kind === "above" ? 58 : 151}" r="24" fill="#f9b342" stroke="#e38c39" stroke-width="3"/>`,
    );
  if (["near", "far"].includes(kind))
    return base(
      `<path d="m24 68 45-32 45 32v69H24Z" fill="#ffd16a"/><path d="m15 69 54-43 54 43" stroke="#ed7b64" stroke-width="10" fill="none"/><path d="M58 92h24v45H58Z" fill="#8d79c0"/><path d="m81 143 127 37" stroke="#d2ba9a" stroke-width="25"/>${little(kind === "near" ? 125 : 204, kind === "near" ? 113 : 139, "#8661cd", kind === "near" ? 0.8 : 1)}`,
    );
  if (["in-front-of", "behind"].includes(kind))
    return base(
      `${kind === "behind" ? little(136, 85, "#ef8bb0") : ""}<path d="M45 28h155v142H45Z" fill="#9065b3"/><path d="M62 28v142m23-142v142m23-142v142m23-142v142m23-142v142m23-142v142" stroke="#b18acb" stroke-width="8"/>${kind === "in-front-of" ? little(122, 112, "#ef8bb0") : ""}${kind === "behind" ? '<path d="m142 28 43 141h15V28Z" fill="#e3b5e8"/>' : ""}`,
    );
  if (["first", "last", "lead", "follow", "start", "finish"].includes(kind)) {
    const selected = ["first", "lead", "start"].includes(kind) ? 0 : 2;
    return base(
      `<path d="M18 169h204" stroke="#d4c7e7" stroke-width="13"/>${[0, 1, 2].map((n) => `${little(48 + n * 72, 115, n === selected ? "#f28c53" : "#98b4cd", n === selected ? 1 : 0.84)}${n === selected ? '<circle cx="' + (48 + n * 72) + '" cy="33" r="15" fill="#ffce45"/><path d="m' + (41 + n * 72) + ' 33 5 5 9-11" stroke="white" stroke-width="3" fill="none"/>' : ""}`).join("")}`,
    );
  }
  if (
    [
      "give",
      "receive",
      "buy",
      "sell",
      "kind",
      "unkind",
      "polite",
      "rude",
    ].includes(kind)
  ) {
    const right = ["receive", "sell"].includes(kind),
      positive = !["unkind", "rude"].includes(kind);
    return base(
      `${little(50, 125, right ? "#9fb9ca" : "#9562cf")}${little(190, 125, right ? "#9562cf" : "#9fb9ca")}<path d="M66 112h31m47 0h30" stroke="#ffd4ae" stroke-width="9" stroke-linecap="round"/><rect x="95" y="91" width="50" height="42" rx="5" fill="${positive ? "#f59fbd" : "#acb4c5"}"/><path d="M120 91v42m-25-27h50" stroke="#fff0af" stroke-width="5"/>${["buy", "sell"].includes(kind) ? '<ellipse cx="120" cy="154" rx="15" ry="9" fill="#f7c847"/><path d="M99 54h47v24H99Z" fill="white"/><text x="108" y="72" font-size="18" fill="#615273">$5</text>' : `<path d="M29 18h182v34H29Z" fill="white"/><text x="120" y="41" text-anchor="middle" font-family="sans-serif" font-size="17" fill="#714c87">${kind === "rude" ? "Go away!" : kind === "polite" ? "Please!" : positive ? "For you!" : "No help!"}</text>`}`,
    );
  }
  if (["push", "pull", "come", "go"].includes(kind)) {
    const reverse = ["pull", "come"].includes(kind),
      x = reverse ? 167 : 65;
    return base(
      `${little(x, 118)}<path d="M${reverse ? 70 : 128} 97h50v49h-50Z" fill="#efbd65" stroke="#be9250" stroke-width="3"/><circle cx="${reverse ? 80 : 138}" cy="151" r="8" fill="#6a6d8a"/><circle cx="${reverse ? 110 : 168}" cy="151" r="8" fill="#6a6d8a"/><path d="M${reverse ? 152 : 80} 112h${reverse ? -31 : 44}" stroke="#dba77e" stroke-width="8"/><path d="m${reverse ? 175 : 70} 43 ${reverse ? -90 : 90} 0m${reverse ? 85 : 160} 0 ${reverse ? 15 : -15}-12m${reverse ? 85 : 160} 12 ${reverse ? 15 : -15}-12" fill="none" stroke="#b597d2" stroke-width="6" stroke-linecap="round"/>`,
    );
  }
  if (kind === "sit")
    return base(
      `${face(true, 120, 57)}<path d="M96 90h44l-3 49h-47Z" fill="#9366cd"/><path d="M95 133h69v17h-69Z" fill="#435e83"/><path d="m156 143 8 37" stroke="#435e83" stroke-width="11"/><path d="M77 91v78m0-31h83v31" fill="none" stroke="#ae805c" stroke-width="9"/>`,
    );
  if (["wake", "sleep"].includes(kind))
    return base(
      `<path d="M35 123h173v45H35Z" fill="#84cbd2"/><path d="M32 91v90m178-58v58" stroke="#ac865c" stroke-width="9"/><rect x="41" y="102" width="49" height="31" rx="11" fill="#fff7df"/>${face(true, 74, 104)}<path d="M89 106h111v46H89Z" fill="#b8a3dd"/>${kind === "sleep" ? '<path d="M53 103h12m18 0h11" stroke="#6c4d57" stroke-width="5"/><path d="M127 47h24l-24 25h24m21-36h16l-16 17h16" stroke="#9b86c0" stroke-width="4" fill="none"/>' : '<path d="m101 107 20-28m28 29 17-25" stroke="#ffd5ad" stroke-width="10" stroke-linecap="round"/>'}`,
    );
  if (["noisy", "quiet"].includes(kind))
    return base(
      `${person()}${kind === "noisy" ? '<ellipse cx="62" cy="125" rx="20" ry="36" fill="#f9c946" stroke="#c9943b" stroke-width="3"/><ellipse cx="179" cy="125" rx="20" ry="36" fill="#f9c946" stroke="#c9943b" stroke-width="3"/><path d="M25 68q-20 42 0 82m190-82q20 42 0 82" stroke="#ef8164" stroke-width="6" fill="none"/>' : '<path d="M77 112q22-9 43 4 23-13 43-4v49q-24-8-43 4-22-11-43-4Z" fill="#f8c965" stroke="#b69259" stroke-width="3"/><path d="M120 117v45" stroke="#b69259" stroke-width="2"/>'}`,
    );
  if (["tidy", "untidy"].includes(kind))
    return base(
      `<rect x="38" y="43" width="164" height="115" rx="5" fill="#d9ae7b"/><path d="M38 97h164" stroke="#ac7d4e" stroke-width="6"/>${[0, 1, 2, 3, 4, 5].map((n) => `<rect x="${51 + (n % 3) * 48}" y="${53 + Math.floor(n / 3) * 55}" width="28" height="34" rx="3" transform="rotate(${kind === "untidy" ? (n % 2 ? 24 : -18) : 0} ${65 + (n % 3) * 48} ${70 + Math.floor(n / 3) * 55})" fill="${["#7bbfd8", "#bd96dd", "#f2ae7f"][n % 3]}"/>`).join("")}`,
    );
  if (["safe", "dangerous"].includes(kind))
    return base(
      kind === "safe"
        ? '<path d="m120 24 65 21-9 78q-17 32-56 48-42-19-56-48l-9-78Z" fill="#7bc4a7" stroke="#4c9a82" stroke-width="4"/><path d="m81 90 27 27 51-56" stroke="white" stroke-width="12" fill="none" stroke-linecap="round"/>'
        : '<path d="m120 24 88 145H32Z" fill="#ffd25c" stroke="#d58f34" stroke-width="6"/><path d="M120 66v48" stroke="#73594d" stroke-width="12" stroke-linecap="round"/><circle cx="120" cy="142" r="7" fill="#73594d"/>',
    );
  if (["easy", "difficult"].includes(kind))
    return base(
      kind === "easy"
        ? '<rect x="48" y="48" width="144" height="112" rx="15" fill="#abe2c8"/><path d="m78 99 28 29 54-63" stroke="#478f78" stroke-width="10" fill="none" stroke-linecap="round"/>'
        : '<path d="M38 34h164v136H38Zm22 20h119v94H60Zm22 21h75v49H82Z" stroke="#9c7bc0" stroke-width="7" fill="none"/><path d="m38 94 22 0m60-60v20m59 59h23m-82 35v22" stroke="#e8dafa" stroke-width="12"/>',
    );
  if (["good", "bad"].includes(kind))
    return base(
      `<path d="M120 59q-46-35-68 7-22 54 21 86 29 20 47 5 25 15 51-8 37-40 7-78-21-28-58-12Z" fill="${kind === "good" ? "#f77e67" : "#b49b62"}" stroke="#9b6b52" stroke-width="3"/><path d="M120 60q-6-30 12-42" stroke="#88633d" stroke-width="7" fill="none"/><path d="M128 34q32-25 48 0-19 22-48 0Z" fill="#78bc7b"/>${kind === "good" ? '<ellipse cx="77" cy="91" rx="10" ry="20" fill="#ffd7b5" transform="rotate(23 77 91)"/>' : '<ellipse cx="80" cy="104" rx="13" ry="16" fill="#7c7650"/><ellipse cx="150" cy="125" rx="17" ry="10" fill="#8d7f4e"/>'}`,
    );
  if (["sun", "moon"].includes(kind))
    return base(
      kind === "sun"
        ? '<circle cx="120" cy="85" r="39" fill="#ffca38"/><path d="M120 28V12m0 145v-16M61 85H43m154 0h-18M79 44 67 32m106 106-12-12m0-82 12-12m-94 94-12 12" stroke="#ffb628" stroke-width="7" stroke-linecap="round"/><path d="M0 177q70-57 135-7t105-7v37H0Z" fill="#79ce86"/>'
        : '<path d="M148 29a58 58 0 1 0 26 86 49 49 0 0 1-26-86Z" fill="#ffeeb7"/><circle cx="45" cy="39" r="3" fill="white"/><circle cx="198" cy="76" r="3" fill="white"/><circle cx="175" cy="24" r="4" fill="white"/><path d="M0 177q70-57 135-7t105-7v37H0Z" fill="#254d78"/>',
      kind === "sun" ? "#d9f5ff" : "#203e73",
    );
  if (["black", "white"].includes(kind))
    return base(
      `<path d="M72 73q-17-50 24-39 25-42 44 0 49-5 26 35 41 29 1 44 1 47-37 27-35 38-49-8-44-1-19-37Z" fill="${kind === "black" ? "#253147" : "#fff"}" stroke="#647a90" stroke-width="3"/>`,
      "#eadffc",
    );
  if (["newshoe", "oldshoe"].includes(kind))
    return base(
      `<path d="M57 61h67l10 45 51 21q17 13 0 32H45q-8-23 2-37Z" fill="${kind === "newshoe" ? "#fb7859" : "#b68c63"}" stroke="#6b5b65" stroke-width="3"/><path d="M43 148h148v15H43Z" fill="#fff9ed"/><path d="m95 83 28-3m-28 19 31-3m-29 20 32-3" stroke="#fff3d9" stroke-width="5"/>${kind === "oldshoe" ? '<path d="m59 113 18 14m0-15-17 17m89 11 22 6" stroke="#6a5545" stroke-width="4"/>' : '<path d="m188 40 4 13 14 4-14 4-4 13-4-13-13-4 13-4Z" fill="#ffc938"/>'}`,
    );
  if (["hot", "cold", "warm", "cool"].includes(kind))
    return base(
      `<path d="M60 80h102v74q-51 29-102 0Z" fill="${["cold", "cool"].includes(kind) ? "#54b9e0" : "#fa8657"}"/><path d="M164 90q57-8 37 41-8 18-36 12" fill="none" stroke="#6592ac" stroke-width="12"/>${["cold", "cool"].includes(kind) ? '<path d="m83 71 23-14 20 16-10 25-28-5Z" fill="#d3f9ff" stroke="#81cada"/><path d="m126 55 25 6 6 24-24 12-16-20Z" fill="#e5fbff" stroke="#81cada"/>' : '<path d="M82 65q-16-12 0-24t0-22m35 46q-16-12 0-24t0-22m35 46q-16-12 0-24t0-22" stroke="#e78c91" stroke-width="5" fill="none"/>'}`,
    );
  if (
    [
      "big",
      "small",
      "tall",
      "short",
      "high",
      "low",
      "long",
      "thick",
      "thin",
      "wide",
      "narrow",
    ].includes(kind)
  ) {
    if (["long", "thick", "thin"].includes(kind))
      return base(
        `<g transform="translate(34 120) rotate(-22)"><path d="M0 0h${kind === "long" ? 165 : 115}v${kind === "thick" ? 35 : kind === "thin" ? 10 : 22}H0Z" fill="#fbcb4c" stroke="#bd8c47"/><path d="m${kind === "long" ? 165 : 115} 0 25 ${kind === "thick" ? 17 : kind === "thin" ? 5 : 11}-${25} ${kind === "thick" ? 18 : kind === "thin" ? 5 : 11}Z" fill="#eac6a2"/></g>`,
      );
    const size = ["big", "tall", "high", "wide"].includes(kind) ? 1 : 0.55;
    return base(
      `<path d="M20 178h200" stroke="#79b394" stroke-width="7"/><g transform="translate(${120 - size * 65} ${178 - size * 145}) scale(${size})"><path d="M55 70h22v75H55Z" fill="#a57248"/><circle cx="65" cy="52" r="50" fill="#62c77b"/><circle cx="39" cy="67" r="30" fill="#77d88b"/><circle cx="91" cy="64" r="30" fill="#4fba70"/><circle cx="45" cy="42" r="5" fill="#f99763"/><circle cx="85" cy="64" r="5" fill="#f99763"/></g>`,
    );
  }
  if (["full", "empty", "deep", "shallow"].includes(kind))
    return base(
      `<path d="M70 34h100l-10 138H80Z" fill="#ffffffaa" stroke="#719fbb" stroke-width="5"/>${kind === "empty" ? "" : `<path d="M${kind === "shallow" ? 79 : 74} ${kind === "shallow" ? 135 : kind === "deep" ? 57 : 52}h${kind === "shallow" ? 82 : 92}l-7 ${kind === "shallow" ? 31 : kind === "deep" ? 109 : 114}H81Z" fill="#4fb8e2aa"/>`}`,
    );
  if (
    [
      "open",
      "closed",
      "inside",
      "outside",
      "in-front-of",
      "behind",
      "upstairs",
      "downstairs",
      "above",
      "below",
      "near",
      "far",
      "north",
      "south",
      "left",
      "right",
      "first",
      "last",
    ].includes(kind)
  ) {
    const house =
      '<path d="m55 80 65-48 65 48v96H55Z" fill="#ffd66d" stroke="#c1974e" stroke-width="2"/><path d="m45 81 75-59 75 59" stroke="#ed795f" stroke-width="15" stroke-linejoin="round" fill="none"/><path d="M104 119h39v57h-39Z" fill="#7d67b8"/><rect x="69" y="100" width="24" height="29" rx="3" fill="#bde9fc"/>';
    if (["north", "south", "left", "right"].includes(kind)) {
      const rotate = { north: 0, south: 180, left: 270, right: 90 }[kind];
      return base(
        `<circle cx="120" cy="100" r="70" fill="#fff9de" stroke="#9cb8ca" stroke-width="4"/><g transform="rotate(${rotate} 120 100)"><path d="m120 37 29 73-29-15-29 15Z" fill="#ee715b"/><path d="m120 163 29-73-29 15-29-15Z" fill="#6b76c8"/></g>`,
      );
    }
    if (["open", "closed"].includes(kind))
      return base(
        `<rect x="65" y="28" width="110" height="150" rx="5" fill="#9b78c6" stroke="#665d8a" stroke-width="5"/>${kind === "open" ? '<path d="m82 43 61-13v148l-61-16Z" fill="#f3c86d" stroke="#b88b4b" stroke-width="3"/><circle cx="128" cy="104" r="5" fill="#715877"/>' : '<rect x="82" y="43" width="78" height="120" fill="#f3c86d"/><circle cx="146" cy="104" r="5" fill="#715877"/>'}`,
      );
    return base(
      `${house}${kind === "behind" ? '<circle cx="182" cy="74" r="15" fill="#ffd4b2"/>' : `<circle cx="${["outside", "far", "near", "in-front-of"].includes(kind) ? (kind === "far" ? 211 : 37) : 123}" cy="${["above", "upstairs"].includes(kind) ? 76 : ["below", "downstairs"].includes(kind) ? 153 : 130}" r="15" fill="#9269d4" stroke="#fff" stroke-width="4"/>`}`,
    );
  }
  if (
    [
      "happy",
      "sad",
      "afraid",
      "brave",
      "sick",
      "healthy",
      "strong",
      "weak",
      "kind",
      "unkind",
      "polite",
      "rude",
      "laugh",
      "cry",
      "young",
      "old",
      "stand",
      "sit",
      "wake",
      "sleep",
      "win",
      "lose",
      "lead",
      "follow",
      "come",
      "go",
      "give",
      "receive",
      "buy",
      "sell",
      "push",
      "pull",
      "start",
      "finish",
    ].includes(kind)
  )
    return base(
      `${person(!["sad", "afraid", "sick", "weak", "cry", "lose", "unkind", "rude"].includes(kind))}${["sick", "sleep"].includes(kind) ? '<path d="M71 109h98v57H71Z" fill="#77c5da" stroke="#5591ac"/>' + (kind === "sick" ? '<path d="M100 47h42v13h-42Z" fill="#fff"/>' : '<path d="M105 70h9m13 0h9" stroke="#6b4d58" stroke-width="4"/>') : ""}${kind === "brave" || kind === "win" ? '<path d="m174 85 9 17 20 3-14 14 3 19-18-9-18 9 3-19-14-14 20-3Z" fill="#ffc736"/>' : ""}${["strong", "weak"].includes(kind) ? `<path d="M58 125h124" stroke="#637084" stroke-width="7"/><rect x="40" y="${kind === "strong" ? 105 : 116}" width="22" height="${kind === "strong" ? 40 : 18}" rx="5" fill="#7384aa"/><rect x="178" y="${kind === "strong" ? 105 : 116}" width="22" height="${kind === "strong" ? 40 : 18}" rx="5" fill="#7384aa"/>` : ""}${["kind", "give", "receive", "buy", "sell", "polite"].includes(kind) ? '<path d="M161 116h44v40h-44Z" fill="#f18da7"/><path d="M183 116v40m-22-25h44" stroke="#fff0af" stroke-width="5"/>' : ""}${kind === "old" ? '<path d="M91 50q6-36 34-29 27 0 26 31" fill="#d4d4db"/>' : ""}${["cry", "afraid"].includes(kind) ? '<path d="m86 84-5 10q-2 8 5 8t5-8Z" fill="#78caef"/>' : ""}`,
      "#f5e5ff",
    );
  if (
    [
      "clean",
      "dirty",
      "tidy",
      "untidy",
      "wet",
      "dry",
      "hard",
      "soft",
      "good",
      "bad",
      "safe",
      "dangerous",
      "easy",
      "difficult",
      "noisy",
      "quiet",
      "rich",
      "poor",
      "heavy",
      "light",
      "early",
      "late",
    ].includes(kind)
  ) {
    if (["early", "late"].includes(kind))
      return base(
        `<circle cx="120" cy="100" r="70" fill="white" stroke="#8673bd" stroke-width="10"/><path d="M120 48v54l${kind === "early" ? "-38 -15" : "40 28"}" stroke="#486174" stroke-width="6" stroke-linecap="round" fill="none"/>`,
      );
    if (["rich", "poor"].includes(kind))
      return base(
        Array.from(
          { length: kind === "rich" ? 6 : 1 },
          (_, i) =>
            `<ellipse cx="${70 + (i % 3) * 48}" cy="${147 - Math.floor(i / 3) * 42}" rx="27" ry="15" fill="#f7c844" stroke="#dba330" stroke-width="3"/><path d="M${43 + (i % 3) * 48} ${147 - Math.floor(i / 3) * 42}v10q27 25 54 0v-10" fill="#eeb333"/>`,
        ).join(""),
      );
    return base(
      `<path d="M65 56h111l19 101q-70 30-150 0Z" fill="${["dirty", "untidy"].includes(kind) ? "#ae9a77" : "#82cdda"}" stroke="#608898" stroke-width="3"/>${["dirty", "untidy"].includes(kind) ? '<path d="m80 81 20-4 12 24-27 11Zm51 44 21-13 16 27-32 6Z" fill="#8b6b49"/>' : ""}${kind === "wet" ? '<path d="m67 31-9 20q0 13 10 13t9-13Zm74-13-9 20q0 13 10 13t9-13Zm52 21-9 20q0 13 10 13t9-13Z" fill="#63b6ee"/>' : ""}${["clean", "tidy", "dry", "soft", "light", "easy", "quiet", "good", "safe"].includes(kind) ? '<path d="m188 32 5 13 14 5-14 4-5 14-4-14-13-4 13-5Z" fill="#ffcd42"/>' : ""}`,
    );
  }
  return base(
    '<circle cx="120" cy="90" r="50" fill="#c19be7"/><path d="M77 143q43-24 86 0" fill="none" stroke="#f5b963" stroke-width="12"/>',
  );
}
