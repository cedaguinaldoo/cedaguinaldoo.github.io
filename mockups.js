/* Dashboard mockups: self-contained SVG previews for the portfolio cards.
   Replace any of these with a real screenshot by setting `imageUrl` in data.js. */
(function () {
  "use strict";

  function buildDashboardSvgPreview(dash, index = 0, uid = "x") {
    const mode = dash?.previewType || (index === 0 ? "booked_vs_invoiced" : "warehouse_movement");
  
    if (mode === "booked_vs_invoiced") {
      const dailyValues = [0.4, 0.7, 0.2, 1.8, 2.2, 0.5, 0.8, 0.3, 1.6, 1.9, 0.9, 3.8, 0.7, 1.1, 3.6, 0.8, 1.0, 0.3, 2.5, 2.8, 1.4, 0.4, 5.4];
      const maxDaily = 5.6;
      const barAreaStartX = 6;
      const barAreaWidth = 672;
      const stepX = barAreaWidth / dailyValues.length;
      const barWidth = Math.max(10, stepX * 0.56);
      const baselineY = 90;
      const maxBarHeight = 56;
  
      const barsSvg = dailyValues.map((val, i) => {
        const h = Math.max(4, Math.round((val / maxDaily) * maxBarHeight));
        const x = Math.round(barAreaStartX + i * stepX + (stepX - barWidth) / 2);
        const y = baselineY - h;
        return `
          <g>
            <text x="${x + barWidth / 2}" y="${y - 4}" text-anchor="middle" fill="#fbbf24" font-size="8.5" font-weight="600" font-family="Inter, sans-serif">${val.toFixed(1)}M</text>
            <rect x="${x}" y="${y}" width="${barWidth}" height="${h}" rx="2" fill="#f59e0b" />
            <text x="${x + barWidth / 2}" y="${baselineY + 12}" text-anchor="middle" fill="#9ca3af" font-size="8" font-family="Inter, sans-serif">${i + 1}</text>
          </g>`;
      }).join("");
  
      return `
        <svg viewBox="0 0 720 390" class="w-full h-full rounded-xl bg-[#0b0c10] select-none" role="img" aria-label="Booked vs Invoiced Performance Overview">
          <defs>
            <linearGradient id="nexusAmberBg-${uid}" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stop-color="#18181b" /><stop offset="100%" stop-color="#09090b" />
            </linearGradient>
            <linearGradient id="nexusBadgeGrad-${uid}" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stop-color="#f59e0b" /><stop offset="100%" stop-color="#d97706" />
            </linearGradient>
          </defs>
          <rect x="0" y="0" width="720" height="390" fill="url(#nexusAmberBg-${uid})" />
          <polygon points="0,0 130,0 65,95 0,95" fill="#f59e0b" opacity="0.14" />
          <polygon points="720,0 595,0 655,88 720,88" fill="#f59e0b" opacity="0.12" />
          <polygon points="0,390 110,390 55,310 0,310" fill="#f59e0b" opacity="0.1" />
  
          <g transform="translate(18, 12)">
            <rect x="0" y="0" width="126" height="36" rx="8" fill="url(#nexusBadgeGrad-${uid})" />
            <polygon points="12,26 12,10 24,26 24,10" fill="none" stroke="#111827" stroke-width="2.6" stroke-linejoin="round" />
            <text x="32" y="23" fill="#111827" font-size="15" font-weight="900" letter-spacing="1.2" font-family="Inter, sans-serif">NEXUS</text>
            <text x="63" y="33" text-anchor="middle" fill="#1f2937" font-size="6.2" font-weight="700" font-family="Inter, sans-serif">ANALYTICS SUITE</text>
          </g>
          <text x="515" y="36" text-anchor="middle" fill="#f59e0b" font-size="18" font-weight="900" font-style="italic" letter-spacing="1" font-family="Inter, sans-serif">BOOKED VS INVOICED</text>
  
          <g transform="translate(18, 58)">
            <rect x="0" y="0" width="114" height="176" rx="6" fill="#14151a" stroke="#27272a" stroke-width="1" />
            <text x="10" y="24" fill="#e5e7eb" font-size="9" font-weight="700" font-family="Inter, sans-serif">COMPANY OWNED</text>
            <line x1="8" y1="34" x2="106" y2="34" stroke="#f59e0b" stroke-width="1.5" />
            <text x="10" y="56" fill="#d1d5db" font-size="9" font-weight="600" font-family="Inter, sans-serif">E-COMMERCE</text>
            <line x1="8" y1="66" x2="106" y2="66" stroke="#f59e0b" stroke-width="1.5" />
            <text x="10" y="88" fill="#d1d5db" font-size="9" font-weight="600" font-family="Inter, sans-serif">GEN TRADE</text>
            <line x1="8" y1="98" x2="106" y2="98" stroke="#f59e0b" stroke-width="1.5" />
            <text x="10" y="120" fill="#d1d5db" font-size="9" font-weight="600" font-family="Inter, sans-serif">OFFICE ACCOUNT</text>
            <line x1="8" y1="130" x2="106" y2="130" stroke="#f59e0b" stroke-width="1.5" />
            <rect x="6" y="139" width="102" height="28" rx="4" fill="#f59e0b" />
            <text x="57" y="157" text-anchor="middle" fill="#111827" font-size="9" font-weight="800" font-family="Inter, sans-serif">SISTER COMPANY</text>
          </g>
  
          <g transform="translate(142, 58)">
            <rect x="0" y="0" width="186" height="176" rx="6" fill="#14151a" stroke="#27272a" stroke-width="1" />
            <text x="93" y="20" text-anchor="middle" fill="#e5e7eb" font-size="9.5" font-weight="700" font-family="Inter, sans-serif">INVOICED vs TARGET</text>
            <path d="M 32 126 A 61 61 0 0 1 154 126" fill="none" stroke="#e5e7eb" stroke-width="16" stroke-linecap="butt" />
            <path d="M 32 126 A 61 61 0 0 1 135 78" fill="none" stroke="#f59e0b" stroke-width="16" stroke-linecap="butt" />
            <text x="93" y="114" text-anchor="middle" fill="#ffffff" font-size="22" font-weight="800" font-family="Inter, sans-serif">18.42M</text>
            <text x="24" y="142" fill="#e5e7eb" font-size="8.5" font-weight="600" font-family="Inter, sans-serif">73.68%</text>
            <text x="162" y="142" text-anchor="end" fill="#e5e7eb" font-size="8.5" font-weight="600" font-family="Inter, sans-serif">25M</text>
          </g>
  
          <g transform="translate(336, 58)">
            <rect x="0" y="0" width="146" height="176" rx="6" fill="#14151a" stroke="#27272a" stroke-width="1" />
            <text x="73" y="42" text-anchor="middle" fill="#ffffff" font-size="21" font-weight="800" font-family="Inter, sans-serif">31.15M</text>
            <text x="73" y="57" text-anchor="middle" fill="#f59e0b" font-size="8.5" font-weight="700" font-family="Inter, sans-serif">BOOKED TOTAL</text>
            <text x="73" y="128" text-anchor="middle" fill="#ffffff" font-size="21" font-weight="800" font-family="Inter, sans-serif">18.42M</text>
            <text x="73" y="143" text-anchor="middle" fill="#f59e0b" font-size="8.5" font-weight="700" font-family="Inter, sans-serif">INVOICED TOTAL</text>
          </g>
  
          <g transform="translate(490, 58)">
            <rect x="0" y="0" width="212" height="176" rx="6" fill="#14151a" stroke="#27272a" stroke-width="1" />
            <text x="106" y="20" text-anchor="middle" fill="#e5e7eb" font-size="9.5" font-weight="700" font-family="Inter, sans-serif">INVOICED TOTAL per CLUSTER</text>
            <path d="M 114 104 L 114 58 A 46 46 0 1 1 101 148 Z" fill="#f59e0b" />
            <path d="M 114 104 L 101 148 A 46 46 0 0 1 73 82 Z" fill="#eab308" />
            <path d="M 114 104 L 73 82 A 46 46 0 0 1 99 60 Z" fill="#fde68a" />
            <path d="M 114 104 L 99 60 A 46 46 0 0 1 114 58 Z" fill="#d97706" />
            <text x="163" y="72" fill="#e5e7eb" font-size="7.5" font-weight="600" font-family="Inter, sans-serif">NCR 13.8M</text>
            <text x="64" y="138" text-anchor="end" fill="#e5e7eb" font-size="7.5" font-weight="600" font-family="Inter, sans-serif">NORTH 10.4M</text>
            <text x="72" y="64" text-anchor="end" fill="#e5e7eb" font-size="7.5" font-weight="600" font-family="Inter, sans-serif">VISAYAS 5.12M</text>
            <text x="116" y="48" text-anchor="middle" fill="#e5e7eb" font-size="7.5" font-weight="600" font-family="Inter, sans-serif">SOUTH 1.83M</text>
          </g>
  
          <g transform="translate(18, 242)">
            <rect x="0" y="0" width="684" height="108" rx="6" fill="#14151a" stroke="#27272a" stroke-width="1" />
            <text x="342" y="16" text-anchor="middle" fill="#e5e7eb" font-size="9.5" font-weight="700" font-family="Inter, sans-serif">INVOICED TOTAL per Day</text>
            ${barsSvg}
          </g>
  
          <g transform="translate(18, 356)" font-family="Inter, sans-serif" font-size="7.5" font-weight="800">
            <text x="48" y="10" text-anchor="middle" fill="#ffffff">BVI</text>
            <rect x="12" y="14" width="72" height="2.5" fill="#ffffff" />
            <text x="145" y="10" text-anchor="middle" fill="#f59e0b">FR</text>
            <rect x="108" y="14" width="74" height="2" fill="#f59e0b" />
            <text x="242" y="10" text-anchor="middle" fill="#f59e0b">FR PER CLUSTER</text>
            <rect x="204" y="14" width="76" height="2" fill="#f59e0b" />
            <text x="338" y="10" text-anchor="middle" fill="#f59e0b">NOT INVOICE</text>
            <rect x="300" y="14" width="76" height="2" fill="#f59e0b" />
            <text x="434" y="10" text-anchor="middle" fill="#f59e0b">PENDING</text>
            <rect x="396" y="14" width="76" height="2" fill="#f59e0b" />
            <text x="530" y="10" text-anchor="middle" fill="#f59e0b">FSN</text>
            <rect x="492" y="14" width="76" height="2" fill="#f59e0b" />
            <text x="630" y="10" text-anchor="middle" fill="#f59e0b">OUT OF STOCK</text>
            <rect x="588" y="14" width="84" height="2" fill="#f59e0b" />
            <text x="48" y="27" text-anchor="middle" fill="#f59e0b">STOCK CAN SERVE</text>
            <rect x="12" y="30" width="72" height="2" fill="#f59e0b" />
            <text x="145" y="27" text-anchor="middle" fill="#f59e0b">POI</text>
            <rect x="108" y="30" width="74" height="2" fill="#f59e0b" />
            <text x="242" y="27" text-anchor="middle" fill="#f59e0b">PENDING HAKOT</text>
            <rect x="204" y="30" width="76" height="2" fill="#f59e0b" />
            <text x="338" y="27" text-anchor="middle" fill="#f59e0b">MONTH FR</text>
            <rect x="300" y="30" width="76" height="2" fill="#f59e0b" />
            <text x="434" y="27" text-anchor="middle" fill="#f59e0b">INCOMING CV</text>
            <rect x="396" y="30" width="76" height="2" fill="#f59e0b" />
            <text x="530" y="27" text-anchor="middle" fill="#f59e0b">HAKOT RATE</text>
            <rect x="492" y="30" width="76" height="2" fill="#f59e0b" />
            <text x="630" y="27" text-anchor="middle" fill="#f59e0b">PREVIOUS PL</text>
            <rect x="588" y="30" width="84" height="2" fill="#f59e0b" />
          </g>
        </svg>`;
    }
  
    // Warehouse Movement Status Tracker
    const prepDates = [
      { label: "52.6K", h: 3, date: "Nov 17, 2026" },
      { label: "18.9K", h: 2, date: "Nov 21, 2026" },
      { label: "2.1K", h: 1, date: "Nov 23, 2026" },
      { label: "6.8M", h: 16, date: "Nov 25, 2026" },
      { label: "14.2M", h: 34, date: "Nov 26, 2026" },
      { label: "11.4M", h: 27, date: "Nov 27, 2026" },
      { label: "4.7M", h: 11, date: "Nov 28, 2026" }
    ];
  
    const dateBarsSvg = prepDates.map((d, i) => {
      const x = 42 + i * 96;
      const barW = 54;
      const baseY = 66;
      const y = baseY - d.h;
      return `
        <g>
          <text x="${x + barW / 2}" y="${y - 4}" text-anchor="middle" fill="#d97706" font-size="8.5" font-weight="700" font-family="Inter, sans-serif">${d.label}</text>
          <rect x="${x}" y="${y}" width="${barW}" height="${d.h}" fill="#f59e0b" />
          <text x="${x + barW / 2}" y="77" text-anchor="middle" fill="#374151" font-size="7.5" font-family="Inter, sans-serif">${d.date}</text>
        </g>`;
    }).join("");
  
    return `
      <svg viewBox="0 0 720 460" class="w-full h-full rounded-xl bg-[#f8fafc] select-none" role="img" aria-label="Warehouse Movement Status Tracker">
        <g transform="translate(16, 11)">
          <polygon points="2,22 2,5 12,18 12,5" fill="none" stroke="#0d9488" stroke-width="2.6" stroke-linejoin="round" />
          <polygon points="7,24 7,7 17,20 17,7" fill="none" stroke="#f59e0b" stroke-width="2.6" stroke-linejoin="round" />
          <text x="24" y="21" fill="#0f766e" font-size="16" font-weight="900" letter-spacing="0.6" font-family="Inter, sans-serif">NEXUS</text>
          <text x="95" y="20" fill="#111827" font-size="11" font-weight="800" font-family="Inter, sans-serif">WAREHOUSE MOVEMENT STATUS</text>
        </g>
  
        <g transform="translate(342, 8)">
          <text x="181" y="10" text-anchor="middle" fill="#111827" font-size="9.5" font-weight="800" font-family="Inter, sans-serif">TODAY'S PERFORMANCE</text>
          <rect x="0" y="15" width="362" height="44" rx="5" fill="#ffffff" stroke="#d1d5db" stroke-width="1" />
          <text x="92" y="27" text-anchor="middle" fill="#d97706" font-size="7" font-weight="700" font-family="Inter, sans-serif">AMOUNT TO BE PREPARED TODAY</text>
          <rect x="8" y="30" width="168" height="24" rx="3" fill="#ffffff" stroke="#e5e7eb" stroke-width="1" />
          <text x="92" y="46" text-anchor="middle" fill="#1f2937" font-size="12" font-weight="700" font-family="Inter, sans-serif">3.5M</text>
          <text x="270" y="27" text-anchor="middle" fill="#d97706" font-size="7" font-weight="700" font-family="Inter, sans-serif">PREPARED AMOUNT</text>
          <rect x="186" y="30" width="168" height="24" rx="3" fill="#ffffff" stroke="#e5e7eb" stroke-width="1" />
          <text x="270" y="46" text-anchor="middle" fill="#1f2937" font-size="12" font-weight="700" font-family="Inter, sans-serif">6.2M</text>
        </g>
  
        <g transform="translate(16, 38)" font-family="Inter, sans-serif" font-size="7" font-weight="600" fill="#374151">
          <rect x="0" y="0" width="150" height="17" rx="3" fill="#ffffff" stroke="#cbd5e1" stroke-width="1" />
          <text x="8" y="11">DATE ISSUED</text>
          <text x="138" y="11" fill="#6b7280">▾</text>
          <rect x="160" y="0" width="152" height="17" rx="3" fill="#ffffff" stroke="#cbd5e1" stroke-width="1" />
          <text x="168" y="11">COMPLETED DATE</text>
          <text x="300" y="11" fill="#6b7280">▾</text>
          <rect x="0" y="22" width="150" height="17" rx="3" fill="#ffffff" stroke="#cbd5e1" stroke-width="1" />
          <text x="8" y="33">DELIVERY DATE</text>
          <text x="138" y="33" fill="#6b7280">▾</text>
          <rect x="160" y="22" width="152" height="17" rx="3" fill="#ffffff" stroke="#cbd5e1" stroke-width="1" />
          <text x="168" y="33">STATUS</text>
          <text x="300" y="33" fill="#6b7280">▾</text>
        </g>
  
        <g transform="translate(16, 84)">
          <text x="110" y="9" text-anchor="middle" fill="#d97706" font-size="8.5" font-weight="800" font-family="Inter, sans-serif">TOTAL PREPARED AMOUNT</text>
          <rect x="0" y="13" width="220" height="36" rx="4" fill="#ffffff" stroke="#cbd5e1" stroke-width="1" />
          <text x="110" y="38" text-anchor="middle" fill="#374151" font-size="20" font-weight="600" font-family="Inter, sans-serif">628.3M</text>
          <text x="352" y="9" text-anchor="middle" fill="#d97706" font-size="8.5" font-weight="800" font-family="Inter, sans-serif">TOTAL PREPARING/SUBMITTED AMOUNT</text>
          <rect x="234" y="13" width="236" height="36" rx="4" fill="#ffffff" stroke="#cbd5e1" stroke-width="1" />
          <text x="352" y="38" text-anchor="middle" fill="#374151" font-size="20" font-weight="600" font-family="Inter, sans-serif">41.7M</text>
          <text x="586" y="9" text-anchor="middle" fill="#d97706" font-size="8.5" font-weight="800" font-family="Inter, sans-serif">INSUFFICIENT / FOR REPLEN AMOUNT</text>
          <rect x="484" y="13" width="204" height="36" rx="4" fill="#ffffff" stroke="#cbd5e1" stroke-width="1" />
          <text x="586" y="38" text-anchor="middle" fill="#374151" font-size="20" font-weight="600" font-family="Inter, sans-serif">8.9M</text>
        </g>
  
        <g transform="translate(16, 142)">
          <text x="56" y="9" text-anchor="middle" fill="#d97706" font-size="8" font-weight="800" font-family="Inter, sans-serif">TOTAL WPF</text>
          <rect x="0" y="12" width="112" height="22" rx="3" fill="#ffffff" stroke="#cbd5e1" stroke-width="1" />
          <text x="56" y="27" text-anchor="middle" fill="#374151" font-size="11.5" font-weight="600" font-family="Inter, sans-serif">14,832</text>
          <text x="56" y="46" text-anchor="middle" fill="#d97706" font-size="8" font-weight="800" font-family="Inter, sans-serif">PREPARED WPF</text>
          <rect x="0" y="49" width="112" height="22" rx="3" fill="#ffffff" stroke="#cbd5e1" stroke-width="1" />
          <text x="56" y="64" text-anchor="middle" fill="#374151" font-size="11.5" font-weight="600" font-family="Inter, sans-serif">13,514</text>
          <text x="56" y="83" text-anchor="middle" fill="#d97706" font-size="8" font-weight="800" font-family="Inter, sans-serif">PREPARING WPF</text>
          <rect x="0" y="86" width="112" height="22" rx="3" fill="#ffffff" stroke="#cbd5e1" stroke-width="1" />
          <text x="56" y="101" text-anchor="middle" fill="#374151" font-size="11.5" font-weight="600" font-family="Inter, sans-serif">1,318</text>
  
          <rect x="122" y="2" width="154" height="108" rx="5" fill="#ffffff" stroke="#cbd5e1" stroke-width="1" />
          <text x="199" y="16" text-anchor="middle" fill="#111827" font-size="9" font-weight="800" font-family="Inter, sans-serif">FULFILLMENT RATE</text>
          <path d="M 142 86 A 57 57 0 0 1 256 86" fill="none" stroke="#374151" stroke-width="14" />
          <path d="M 142 86 A 57 57 0 0 1 247 52" fill="none" stroke="#f59e0b" stroke-width="14" />
          <text x="199" y="78" text-anchor="middle" fill="#374151" font-size="15" font-weight="700" font-family="Inter, sans-serif">91.2%</text>
          <text x="136" y="100" fill="#111827" font-size="7.5" font-weight="700" font-family="Inter, sans-serif">0%</text>
          <text x="262" y="100" text-anchor="end" fill="#111827" font-size="7.5" font-weight="700" font-family="Inter, sans-serif">100%</text>
  
          <rect x="284" y="2" width="144" height="108" rx="5" fill="#ffffff" stroke="#cbd5e1" stroke-width="1" />
          <rect x="308" y="8" width="9" height="6" fill="#f59e0b" />
          <text x="321" y="14" fill="#374151" font-size="6.5" font-weight="600" font-family="Inter, sans-serif">WITH STOCK AMOUNT</text>
          <rect x="308" y="17" width="9" height="6" fill="#4b5563" />
          <text x="321" y="23" fill="#374151" font-size="6.5" font-weight="600" font-family="Inter, sans-serif">WITHOUT STOCK AMOUNT</text>
          <text x="292" y="35" fill="#374151" font-size="7" font-family="Inter, sans-serif">25M</text>
          <text x="292" y="65" fill="#374151" font-size="7" font-family="Inter, sans-serif">12.5M</text>
          <text x="292" y="95" fill="#374151" font-size="7" font-family="Inter, sans-serif">0</text>
          <line x1="308" y1="93" x2="416" y2="93" stroke="#9ca3af" stroke-width="1" />
          <rect x="332" y="34" width="28" height="59" fill="#f59e0b" />
          <text x="346" y="42" text-anchor="middle" fill="#ffffff" font-size="6.5" font-weight="700" font-family="Inter, sans-serif">24.8M</text>
          <rect x="364" y="75" width="28" height="18" fill="#4b5563" />
          <text x="378" y="82" text-anchor="middle" fill="#ffffff" font-size="6.5" font-weight="700" font-family="Inter, sans-serif">7.3M</text>
          <text x="362" y="104" text-anchor="middle" fill="#374151" font-size="7.5" font-family="Inter, sans-serif">Preparing</text>
  
          <rect x="436" y="2" width="252" height="108" rx="5" fill="#ffffff" stroke="#cbd5e1" stroke-width="1" />
          <text x="562" y="16" text-anchor="middle" fill="#111827" font-size="9" font-weight="800" font-family="Inter, sans-serif">TOTAL AMOUNT PREPARED per WEEK</text>
          <line x1="484" y1="24" x2="484" y2="100" stroke="#9ca3af" stroke-width="1" />
          <rect x="484" y="26" width="168" height="11" fill="#f59e0b" />
          <text x="655" y="34" fill="#d97706" font-size="7" font-weight="700" font-family="Inter, sans-serif">512.9M</text>
          <text x="478" y="51" text-anchor="end" fill="#374151" font-size="7" font-family="Inter, sans-serif">Week 1</text>
          <rect x="484" y="43" width="44" height="11" fill="#f59e0b" />
          <text x="531" y="51" fill="#d97706" font-size="7" font-weight="700" font-family="Inter, sans-serif">108.4M</text>
          <text x="478" y="68" text-anchor="end" fill="#374151" font-size="7" font-family="Inter, sans-serif">Week 2</text>
          <rect x="484" y="60" width="10" height="11" fill="#f59e0b" />
          <text x="497" y="68" fill="#d97706" font-size="7" font-weight="700" font-family="Inter, sans-serif">16.5M</text>
          <text x="478" y="84" text-anchor="end" fill="#374151" font-size="7" font-family="Inter, sans-serif">Week 3</text>
          <rect x="484" y="76" width="4" height="11" fill="#f59e0b" />
          <text x="491" y="84" fill="#d97706" font-size="7" font-weight="700" font-family="Inter, sans-serif">3.8M</text>
          <text x="478" y="99" text-anchor="end" fill="#374151" font-size="7" font-family="Inter, sans-serif">Week 4</text>
          <rect x="484" y="91" width="2" height="10" fill="#f59e0b" />
          <text x="489" y="99" fill="#d97706" font-size="7" font-weight="700" font-family="Inter, sans-serif">1.2M</text>
        </g>
  
        <g transform="translate(16, 260)">
          <rect x="0" y="0" width="688" height="84" rx="5" fill="#ffffff" stroke="#cbd5e1" stroke-width="1" />
          <text x="344" y="15" text-anchor="middle" fill="#111827" font-size="9" font-weight="800" font-family="Inter, sans-serif">PREPARED AMOUNT per COMPLETED DATE</text>
          <polygon points="196,36 488,65 488,69 196,69" fill="#f59e0b" opacity="0.22" />
          <polyline points="196,36 488,65" fill="none" stroke="#f59e0b" stroke-width="2" />
          <line x1="196" y1="36" x2="196" y2="69" stroke="#9ca3af" stroke-width="0.8" />
          <line x1="488" y1="65" x2="488" y2="69" stroke="#9ca3af" stroke-width="0.8" />
          <line x1="28" y1="69" x2="660" y2="69" stroke="#9ca3af" stroke-width="1" />
          <text x="196" y="31" text-anchor="middle" fill="#d97706" font-size="8.5" font-weight="700" font-family="Inter, sans-serif">31.5M</text>
          <text x="196" y="79" text-anchor="middle" fill="#374151" font-size="7.5" font-family="Inter, sans-serif">Dec 1, 2026</text>
          <text x="488" y="59" text-anchor="middle" fill="#d97706" font-size="8.5" font-weight="700" font-family="Inter, sans-serif">6.2M</text>
          <text x="488" y="79" text-anchor="middle" fill="#374151" font-size="7.5" font-family="Inter, sans-serif">Dec 2, 2026</text>
        </g>
  
        <g transform="translate(16, 352)">
          <rect x="0" y="0" width="688" height="86" rx="5" fill="#ffffff" stroke="#cbd5e1" stroke-width="1" />
          <text x="344" y="14" text-anchor="middle" fill="#111827" font-size="9" font-weight="800" font-family="Inter, sans-serif">PREPARING AMOUNT per DATE</text>
          <line x1="28" y1="66" x2="660" y2="66" stroke="#9ca3af" stroke-width="1" />
          ${dateBarsSvg}
        </g>
  
        <g transform="translate(626, 442)">
          <rect x="0" y="0" width="78" height="13" rx="3" fill="#e2e8f0" stroke="#cbd5e1" stroke-width="0.8" />
          <text x="39" y="9.5" text-anchor="middle" fill="#0f766e" font-size="7" font-weight="800" letter-spacing="0.8" font-family="Inter, sans-serif">NEXUS BI</text>
        </g>
      </svg>`;
  }

  window.buildDashboardSvgPreview = buildDashboardSvgPreview;
})();
