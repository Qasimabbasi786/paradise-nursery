const encodeSvg = (svg) =>
  `data:image/svg+xml;utf8,${encodeURIComponent(svg.trim())}`;

const createPlantIllustration = ({
  bgStart = '#edf5ee',
  bgEnd = '#d6e8d8',
  potColor = '#c46d4c',
  potRim = '#d88261',
  potShadow = '#9d4f34',
  foliageMarkup,
}) =>
  encodeSvg(`
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 360 270" width="360" height="270" role="img">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="${bgStart}" />
      <stop offset="100%" stop-color="${bgEnd}" />
    </linearGradient>
    <linearGradient id="potGrad" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stop-color="${potRim}" />
      <stop offset="55%" stop-color="${potColor}" />
      <stop offset="100%" stop-color="${potShadow}" />
    </linearGradient>
  </defs>
  <rect width="360" height="270" fill="url(#bg)" />
  <circle cx="180" cy="118" r="88" fill="#ffffff" fill-opacity="0.45" />
  <ellipse cx="180" cy="242" rx="64" ry="10" fill="#1b3a24" fill-opacity="0.16" />
  ${foliageMarkup}
  <path d="M132 182 L228 182 L214 238 Q180 245 146 238 Z" fill="url(#potGrad)" />
  <rect x="124" y="168" width="112" height="16" rx="6" fill="${potRim}" />
  <rect x="126" y="182" width="108" height="4" fill="${potShadow}" fill-opacity="0.35" />
</svg>
`);

const SPECIES_ART = {
  snake: createPlantIllustration({
    potColor: '#d9d3c7',
    potRim: '#eae5da',
    potShadow: '#b4ac9d',
    foliageMarkup: `
      <path d="M160 172 Q142 108 148 44 Q166 95 170 172 Z" fill="#2d6a4f" stroke="#d9ed92" stroke-width="3" />
      <path d="M174 172 Q178 90 184 30 Q196 92 192 172 Z" fill="#1b4332" stroke="#b5e48c" stroke-width="3" />
      <path d="M192 172 Q212 104 214 54 Q198 106 184 172 Z" fill="#40916c" stroke="#d9ed92" stroke-width="2.5" />
      <path d="M148 172 Q132 128 134 86 Q152 122 158 172 Z" fill="#52b788" stroke="#e9f5db" stroke-width="2" />
    `,
  }),
  spider: createPlantIllustration({
    bgStart: '#f0f7f1',
    bgEnd: '#d8eadb',
    foliageMarkup: `
      <path d="M180 170 Q135 90 88 122 Q134 114 174 172 Z" fill="#2d6a4f" />
      <path d="M180 170 Q138 96 96 120 Q138 108 176 172 Z" fill="#f1faee" fill-opacity="0.7" />
      <path d="M180 170 Q228 84 274 126 Q226 110 186 172 Z" fill="#40916c" />
      <path d="M180 170 Q222 92 266 124 Q224 104 184 172 Z" fill="#f1faee" fill-opacity="0.65" />
      <path d="M180 170 Q162 72 154 46 Q178 88 184 170 Z" fill="#52b788" />
      <path d="M182 170 Q204 78 214 50 Q194 94 186 170 Z" fill="#2d6a4f" />
      <path d="M226 138 Q254 168 258 196" stroke="#74c69d" stroke-width="2.5" fill="none" />
      <path d="M258 196 Q244 212 248 224 M258 196 Q272 212 268 224 M258 196 Q258 216 258 228" stroke="#40916c" stroke-width="3" fill="none" />
    `,
  }),
  peaceLily: createPlantIllustration({
    bgStart: '#eef5ef',
    bgEnd: '#d3e3d6',
    potColor: '#3a5a40',
    potRim: '#588157',
    potShadow: '#283e2c',
    foliageMarkup: `
      <path d="M168 170 Q124 124 114 82 Q154 96 174 170 Z" fill="#1b4332" />
      <path d="M190 170 Q236 122 246 84 Q208 98 184 170 Z" fill="#2d6a4f" />
      <path d="M178 170 Q150 112 162 66 Q186 104 182 170 Z" fill="#40916c" />
      <path d="M162 168 L152 68" stroke="#52b788" stroke-width="3" />
      <path d="M152 40 Q132 62 152 84 Q172 62 152 40 Z" fill="#ffffff" stroke="#d8e2dc" stroke-width="1.5" />
      <rect x="150" y="54" width="4" height="18" rx="2" fill="#f4d35e" />
      <path d="M196 168 L208 58" stroke="#52b788" stroke-width="3" />
      <path d="M208 30 Q188 54 208 76 Q228 54 208 30 Z" fill="#ffffff" stroke="#d8e2dc" stroke-width="1.5" />
      <rect x="206" y="44" width="4" height="18" rx="2" fill="#f4d35e" />
    `,
  }),
  bostonFern: createPlantIllustration({
    bgStart: '#edf7ee',
    bgEnd: '#cfe7d4',
    foliageMarkup: `
      <g fill="none" stroke-linecap="round">
        <path d="M176 172 Q130 120 88 128" stroke="#2d6a4f" stroke-width="4" />
        <path d="M180 172 Q150 96 124 58" stroke="#40916c" stroke-width="4" />
        <path d="M182 172 Q184 88 184 40" stroke="#2d6a4f" stroke-width="4" />
        <path d="M184 172 Q212 96 238 60" stroke="#52b788" stroke-width="4" />
        <path d="M186 172 Q232 120 272 130" stroke="#2d6a4f" stroke-width="4" />
      </g>
      <g fill="#52b788">
        <ellipse cx="106" cy="126" rx="14" ry="5" transform="rotate(-20 106 126)" />
        <ellipse cx="128" cy="134" rx="16" ry="5" transform="rotate(-25 128 134)" />
        <ellipse cx="136" cy="76" rx="15" ry="5" transform="rotate(35 136 76)" />
        <ellipse cx="152" cy="96" rx="17" ry="5" transform="rotate(30 152 96)" />
        <ellipse cx="184" cy="64" rx="16" ry="5" />
        <ellipse cx="184" cy="86" rx="18" ry="5" />
        <ellipse cx="222" cy="78" rx="15" ry="5" transform="rotate(-35 222 78)" />
        <ellipse cx="208" cy="100" rx="17" ry="5" transform="rotate(-30 208 100)" />
        <ellipse cx="252" cy="126" rx="14" ry="5" transform="rotate(20 252 126)" />
        <ellipse cx="232" cy="136" rx="16" ry="5" transform="rotate(25 232 136)" />
      </g>
    `,
  }),
  rubberPlant: createPlantIllustration({
    bgStart: '#f4f0ed',
    bgEnd: '#e1d7cf',
    potColor: '#5c6b57',
    potRim: '#75876f',
    potShadow: '#3f4a3b',
    foliageMarkup: `
      <path d="M180 172 L180 72" stroke="#4a3728" stroke-width="6" stroke-linecap="round" />
      <ellipse cx="144" cy="130" rx="34" ry="18" transform="rotate(-28 144 130)" fill="#1f3b2c" />
      <ellipse cx="216" cy="124" rx="34" ry="18" transform="rotate(26 216 124)" fill="#2d4c3b" />
      <ellipse cx="148" cy="90" rx="30" ry="16" transform="rotate(-20 148 90)" fill="#3b1f2b" />
      <ellipse cx="212" cy="86" rx="30" ry="16" transform="rotate(22 212 86)" fill="#264635" />
      <ellipse cx="180" cy="54" rx="18" ry="30" fill="#4f2939" />
      <path d="M180 34 L180 74" stroke="#d4a373" stroke-width="2" />
    `,
  }),
  aloe: createPlantIllustration({
    bgStart: '#eef6f1',
    bgEnd: '#d5e8dc',
    foliageMarkup: `
      <path d="M174 172 Q122 126 106 88 Q144 108 176 172 Z" fill="#529972" />
      <path d="M186 172 Q238 126 254 88 Q216 108 184 172 Z" fill="#468966" />
      <path d="M176 172 Q148 98 144 48 Q174 96 182 172 Z" fill="#63aa83" />
      <path d="M184 172 Q212 98 216 48 Q186 96 178 172 Z" fill="#529972" />
      <path d="M176 172 Q178 90 180 36 Q186 90 184 172 Z" fill="#74c69d" />
      <circle cx="164" cy="108" r="2" fill="#e9f5db" />
      <circle cx="195" cy="96" r="2" fill="#e9f5db" />
      <circle cx="180" cy="76" r="2" fill="#e9f5db" />
    `,
  }),
  lavender: createPlantIllustration({
    bgStart: '#f4f0f8',
    bgEnd: '#e3d9f0',
    potColor: '#b57b5c',
    potRim: '#cc9171',
    potShadow: '#8d593e',
    foliageMarkup: `
      <g stroke="#6b8f71" stroke-width="3" stroke-linecap="round">
        <line x1="164" y1="172" x2="136" y2="70" />
        <line x1="174" y1="172" x2="162" y2="48" />
        <line x1="182" y1="172" x2="184" y2="40" />
        <line x1="190" y1="172" x2="206" y2="52" />
        <line x1="198" y1="172" x2="226" y2="76" />
      </g>
      <g fill="#7b2cbf">
        <ellipse cx="136" cy="64" rx="7" ry="14" transform="rotate(-16 136 64)" />
        <ellipse cx="162" cy="46" rx="7" ry="16" transform="rotate(-6 162 46)" />
        <ellipse cx="184" cy="38" rx="8" ry="18" />
        <ellipse cx="206" cy="50" rx="7" ry="16" transform="rotate(10 206 50)" />
        <ellipse cx="226" cy="72" rx="7" ry="14" transform="rotate(18 226 72)" />
      </g>
      <g fill="#9d4edd">
        <circle cx="184" cy="32" r="4" />
        <circle cx="162" cy="40" r="3.5" />
        <circle cx="206" cy="44" r="3.5" />
      </g>
    `,
  }),
  jasmine: createPlantIllustration({
    bgStart: '#eef6f0',
    bgEnd: '#d9ebdd',
    foliageMarkup: `
      <path d="M180 172 Q150 110 166 56 Q190 95 206 60" fill="none" stroke="#2d6a4f" stroke-width="4" stroke-linecap="round" />
      <ellipse cx="148" cy="134" rx="18" ry="9" transform="rotate(-24 148 134)" fill="#40916c" />
      <ellipse cx="208" cy="128" rx="18" ry="9" transform="rotate(24 208 128)" fill="#2d6a4f" />
      <ellipse cx="156" cy="96" rx="16" ry="8" transform="rotate(-20 156 96)" fill="#52b788" />
      <ellipse cx="200" cy="94" rx="16" ry="8" transform="rotate(20 200 94)" fill="#40916c" />
      <g fill="#ffffff" stroke="#d8e2dc" stroke-width="1">
        <circle cx="166" cy="56" r="9" />
        <circle cx="206" cy="60" r="9" />
        <circle cx="184" cy="82" r="8" />
        <circle cx="146" cy="74" r="7" />
      </g>
      <g fill="#f4d35e">
        <circle cx="166" cy="56" r="3" />
        <circle cx="206" cy="60" r="3" />
        <circle cx="184" cy="82" r="2.5" />
        <circle cx="146" cy="74" r="2.5" />
      </g>
    `,
  }),
  rosemary: createPlantIllustration({
    bgStart: '#eff5f1',
    bgEnd: '#d5e4db',
    foliageMarkup: `
      <g stroke="#5c4033" stroke-width="4" stroke-linecap="round">
        <line x1="180" y1="172" x2="152" y2="68" />
        <line x1="180" y1="172" x2="180" y2="48" />
        <line x1="180" y1="172" x2="210" y2="72" />
      </g>
      <g stroke="#4f772d" stroke-width="3" stroke-linecap="round">
        <line x1="164" y1="120" x2="144" y2="104" /><line x1="166" y1="120" x2="176" y2="102" />
        <line x1="158" y1="96" x2="138" y2="82" /><line x1="160" y1="96" x2="170" y2="78" />
        <line x1="180" y1="120" x2="164" y2="102" /><line x1="180" y1="120" x2="196" y2="102" />
        <line x1="180" y1="92" x2="164" y2="72" /><line x1="180" y1="92" x2="196" y2="72" />
        <line x1="180" y1="68" x2="168" y2="52" /><line x1="180" y1="68" x2="192" y2="52" />
        <line x1="196" y1="120" x2="216" y2="104" /><line x1="202" y1="96" x2="222" y2="82" />
      </g>
    `,
  }),
  mint: createPlantIllustration({
    bgStart: '#ecf7ef',
    bgEnd: '#cdebd5',
    foliageMarkup: `
      <g stroke="#2d6a4f" stroke-width="3.5" stroke-linecap="round">
        <line x1="172" y1="172" x2="146" y2="78" />
        <line x1="180" y1="172" x2="180" y2="56" />
        <line x1="188" y1="172" x2="214" y2="82" />
      </g>
      <g fill="#40916c">
        <ellipse cx="144" cy="128" rx="22" ry="12" transform="rotate(-18 144 128)" />
        <ellipse cx="216" cy="128" rx="22" ry="12" transform="rotate(18 216 128)" />
        <ellipse cx="152" cy="96" rx="20" ry="11" transform="rotate(-14 152 96)" fill="#52b788" />
        <ellipse cx="208" cy="98" rx="20" ry="11" transform="rotate(14 208 98)" fill="#52b788" />
        <ellipse cx="180" cy="70" rx="18" ry="11" fill="#74c69d" />
        <ellipse cx="144" cy="74" rx="14" ry="9" transform="rotate(-10 144 74)" fill="#74c69d" />
        <ellipse cx="214" cy="78" rx="14" ry="9" transform="rotate(10 214 78)" fill="#74c69d" />
      </g>
    `,
  }),
  lemonBalm: createPlantIllustration({
    bgStart: '#f3f8ec',
    bgEnd: '#dcebc8',
    foliageMarkup: `
      <g fill="#6a994e">
        <circle cx="142" cy="134" r="22" />
        <circle cx="218" cy="134" r="22" />
        <circle cx="160" cy="100" r="24" fill="#80b918" />
        <circle cx="200" cy="100" r="24" fill="#80b918" />
        <circle cx="180" cy="70" r="22" fill="#aacc00" />
      </g>
      <path d="M180 172 L180 78" stroke="#386641" stroke-width="4" />
    `,
  }),
  hyacinth: createPlantIllustration({
    bgStart: '#eef2f9',
    bgEnd: '#d6e0f0',
    potColor: '#e8e5df',
    potRim: '#f4f1eb',
    potShadow: '#c7c2b8',
    foliageMarkup: `
      <path d="M168 172 Q132 110 140 60 Q162 104 174 172 Z" fill="#2d6a4f" />
      <path d="M192 172 Q228 110 220 60 Q198 104 186 172 Z" fill="#40916c" />
      <rect x="176" y="46" width="8" height="124" rx="4" fill="#52b788" />
      <g fill="#5e60ce">
        <circle cx="180" cy="40" r="11" />
        <circle cx="170" cy="54" r="11" />
        <circle cx="190" cy="54" r="11" />
        <circle cx="168" cy="70" r="12" fill="#6930c3" />
        <circle cx="192" cy="70" r="12" fill="#6930c3" />
        <circle cx="180" cy="64" r="12" fill="#7400b8" />
        <circle cx="172" cy="86" r="11" />
        <circle cx="188" cy="86" r="11" />
      </g>
    `,
  }),
  zzPlant: createPlantIllustration({
    bgStart: '#edf4ee',
    bgEnd: '#d0e2d3',
    potColor: '#2f3e46',
    potRim: '#3d505a',
    potShadow: '#1e282d',
    foliageMarkup: `
      <g stroke="#2d6a4f" stroke-width="4" stroke-linecap="round">
        <line x1="166" y1="172" x2="146" y2="56" />
        <line x1="180" y1="172" x2="180" y2="38" />
        <line x1="194" y1="172" x2="214" y2="62" />
      </g>
      <g fill="#1b4332">
        <ellipse cx="140" cy="116" rx="14" ry="8" transform="rotate(-35 140 116)" />
        <ellipse cx="160" cy="112" rx="14" ry="8" transform="rotate(35 160 112)" />
        <ellipse cx="136" cy="86" rx="13" ry="7" transform="rotate(-35 136 86)" fill="#2d6a4f" />
        <ellipse cx="156" cy="82" rx="13" ry="7" transform="rotate(35 156 82)" fill="#2d6a4f" />
        <ellipse cx="168" cy="108" rx="15" ry="8" transform="rotate(-30 168 108)" />
        <ellipse cx="192" cy="108" rx="15" ry="8" transform="rotate(30 192 108)" />
        <ellipse cx="168" cy="76" rx="14" ry="8" transform="rotate(-30 168 76)" fill="#2d6a4f" />
        <ellipse cx="192" cy="76" rx="14" ry="8" transform="rotate(30 192 76)" fill="#2d6a4f" />
        <ellipse cx="180" cy="44" rx="10" ry="14" fill="#40916c" />
        <ellipse cx="204" cy="112" rx="14" ry="8" transform="rotate(-35 204 112)" />
        <ellipse cx="224" cy="116" rx="14" ry="8" transform="rotate(35 224 116)" />
        <ellipse cx="206" cy="82" rx="13" ry="7" transform="rotate(-35 206 82)" fill="#2d6a4f" />
        <ellipse cx="224" cy="86" rx="13" ry="7" transform="rotate(35 224 86)" fill="#2d6a4f" />
      </g>
    `,
  }),
  pothos: createPlantIllustration({
    bgStart: '#eef7ef',
    bgEnd: '#d5ead8',
    foliageMarkup: `
      <path d="M164 170 Q120 140 94 198" fill="none" stroke="#40916c" stroke-width="3.5" stroke-linecap="round" />
      <path d="M196 170 Q242 138 268 196" fill="none" stroke="#2d6a4f" stroke-width="3.5" stroke-linecap="round" />
      <g fill="#52b788">
        <path d="M150 132 Q122 104 148 80 Q176 104 150 132 Z" />
        <path d="M206 132 Q178 104 204 80 Q232 104 206 132 Z" fill="#40916c" />
        <path d="M180 120 Q154 88 180 62 Q206 88 180 120 Z" fill="#74c69d" />
        <path d="M106 178 Q88 164 102 146 Q122 162 106 178 Z" fill="#95d5b2" />
        <path d="M254 178 Q236 162 256 146 Q272 164 254 178 Z" fill="#74c69d" />
      </g>
    `,
  }),
  jade: createPlantIllustration({
    bgStart: '#f2f6ef',
    bgEnd: '#dce6d5',
    foliageMarkup: `
      <path d="M180 172 L180 112 M180 136 L146 98 M180 126 L214 96" stroke="#7f5539" stroke-width="9" stroke-linecap="round" />
      <g fill="#4f772d">
        <ellipse cx="140" cy="96" rx="18" ry="12" transform="rotate(-18 140 96)" />
        <ellipse cx="158" cy="80" rx="16" ry="11" transform="rotate(14 158 80)" fill="#6a994e" />
        <ellipse cx="180" cy="100" rx="18" ry="12" />
        <ellipse cx="180" cy="74" rx="17" ry="11" fill="#6a994e" />
        <ellipse cx="218" cy="94" rx="18" ry="12" transform="rotate(18 218 94)" />
        <ellipse cx="204" cy="76" rx="16" ry="11" transform="rotate(-14 204 76)" fill="#6a994e" />
      </g>
    `,
  }),
  castIron: createPlantIllustration({
    bgStart: '#edf3ee',
    bgEnd: '#d2e0d4',
    potColor: '#524940',
    potRim: '#6a5f54',
    potShadow: '#3a332d',
    foliageMarkup: `
      <path d="M168 172 Q132 106 138 48 Q166 94 174 172 Z" fill="#1b4332" />
      <path d="M178 172 Q174 92 180 34 Q192 92 186 172 Z" fill="#2d6a4f" />
      <path d="M190 172 Q226 106 220 48 Q194 94 184 172 Z" fill="#1b4332" />
      <path d="M154 172 Q118 122 120 76 Q146 112 162 172 Z" fill="#344e41" />
      <path d="M204 172 Q240 122 238 76 Q212 112 196 172 Z" fill="#344e41" />
    `,
  }),
  haworthia: createPlantIllustration({
    bgStart: '#eef5f0',
    bgEnd: '#d6e5da',
    potColor: '#cb997e',
    potRim: '#ddbea9',
    potShadow: '#a5755c',
    foliageMarkup: `
      <path d="M172 170 L114 114 L158 148 Z" fill="#1b4332" />
      <path d="M188 170 L246 114 L202 148 Z" fill="#1b4332" />
      <path d="M174 170 L138 82 L176 142 Z" fill="#2d6a4f" />
      <path d="M186 170 L222 82 L184 142 Z" fill="#2d6a4f" />
      <path d="M174 170 L180 62 L186 170 Z" fill="#40916c" />
      <g stroke="#ffffff" stroke-width="2" stroke-opacity="0.85">
        <line x1="132" y1="130" x2="144" y2="124" />
        <line x1="152" y1="112" x2="162" y2="108" />
        <line x1="175" y1="98" x2="185" y2="98" />
        <line x1="198" y1="112" x2="208" y2="108" />
        <line x1="216" y1="130" x2="228" y2="124" />
      </g>
    `,
  }),
  aglaonema: createPlantIllustration({
    bgStart: '#f5eff2',
    bgEnd: '#e6d8df',
    foliageMarkup: `
      <ellipse cx="142" cy="126" rx="30" ry="15" transform="rotate(-32 142 126)" fill="#2d6a4f" />
      <ellipse cx="218" cy="126" rx="30" ry="15" transform="rotate(32 218 126)" fill="#2d6a4f" />
      <ellipse cx="156" cy="92" rx="28" ry="14" transform="rotate(-20 156 92)" fill="#40916c" />
      <ellipse cx="204" cy="92" rx="28" ry="14" transform="rotate(20 204 92)" fill="#40916c" />
      <ellipse cx="180" cy="68" rx="18" ry="28" fill="#52b788" />
      <ellipse cx="180" cy="68" rx="6" ry="20" fill="#e5989b" fill-opacity="0.8" />
      <ellipse cx="156" cy="92" rx="16" ry="4" transform="rotate(-20 156 92)" fill="#ffb4a2" fill-opacity="0.7" />
      <ellipse cx="204" cy="92" rx="16" ry="4" transform="rotate(20 204 92)" fill="#ffb4a2" fill-opacity="0.7" />
    `,
  }),
};

export const plantsArray = [
  {
    category: 'Air Purifying Plants',
    plants: [
      {
        name: 'Snake Plant',
        image: SPECIES_ART.snake,
        description: 'Produces oxygen at night and filters common indoor toxins.',
        cost: '$15',
      },
      {
        name: 'Spider Plant',
        image: SPECIES_ART.spider,
        description: 'Resilient cascading foliage that purifies air effortlessly.',
        cost: '$12',
      },
      {
        name: 'Peace Lily',
        image: SPECIES_ART.peaceLily,
        description: 'Elegant white blooms that thrive in medium-to-low light.',
        cost: '$18',
      },
      {
        name: 'Boston Fern',
        image: SPECIES_ART.bostonFern,
        description: 'Lush feathery fronds that act as a natural humidifier.',
        cost: '$16',
      },
      {
        name: 'Rubber Plant',
        image: SPECIES_ART.rubberPlant,
        description: 'Bold glossy leaves that absorb airborne impurities.',
        cost: '$24',
      },
      {
        name: 'Aloe Vera',
        image: SPECIES_ART.aloe,
        description: 'Soothing medicinal succulent ideal for sunny windowsills.',
        cost: '$14',
      },
    ],
  },
  {
    category: 'Aromatic Fragrant Plants',
    plants: [
      {
        name: 'Lavender',
        image: SPECIES_ART.lavender,
        description: 'Calming violet blossoms known for relaxing herbal aroma.',
        cost: '$20',
      },
      {
        name: 'Jasmine',
        image: SPECIES_ART.jasmine,
        description: 'Sweet-scented star-shaped flowers that brighten living spaces.',
        cost: '$18',
      },
      {
        name: 'Rosemary',
        image: SPECIES_ART.rosemary,
        description: 'Woody Mediterranean herb with crisp, invigorating fragrance.',
        cost: '$15',
      },
      {
        name: 'Mint',
        image: SPECIES_ART.mint,
        description: 'Fresh aromatic leaves perfect for kitchen counters and teas.',
        cost: '$12',
      },
      {
        name: 'Lemon Balm',
        image: SPECIES_ART.lemonBalm,
        description: 'Uplifting citrus-scented foliage that refreshes any room.',
        cost: '$14',
      },
      {
        name: 'Hyacinth',
        image: SPECIES_ART.hyacinth,
        description: 'Vibrant floral cluster delivering rich spring fragrance.',
        cost: '$22',
      },
    ],
  },
  {
    category: 'Low Maintenance Plants',
    plants: [
      {
        name: 'ZZ Plant',
        image: SPECIES_ART.zzPlant,
        description: 'Drought-tolerant emerald stems built for busy schedules.',
        cost: '$22',
      },
      {
        name: 'Pothos',
        image: SPECIES_ART.pothos,
        description: 'Fast-growing trailing vine adaptable to almost any room.',
        cost: '$14',
      },
      {
        name: 'Jade Plant',
        image: SPECIES_ART.jade,
        description: 'Long-lived sculptural succulent symbolizing good fortune.',
        cost: '$17',
      },
      {
        name: 'Cast Iron Plant',
        image: SPECIES_ART.castIron,
        description: 'Nearly indestructible foliage that handles shade and neglect.',
        cost: '$25',
      },
      {
        name: 'Haworthia Zebra',
        image: SPECIES_ART.haworthia,
        description: 'Compact striped succulent suited for desks and shelves.',
        cost: '$13',
      },
      {
        name: 'Chinese Evergreen',
        image: SPECIES_ART.aglaonema,
        description: 'Patterned foliage that flourishes with minimal watering.',
        cost: '$19',
      },
    ],
  },
];

export const parseUnitCost = (cost) => {
  if (typeof cost === 'number') return cost;
  const numeric = Number.parseFloat(String(cost).replace(/[^0-9.]/g, ''));
  return Number.isFinite(numeric) ? numeric : 0;
};
