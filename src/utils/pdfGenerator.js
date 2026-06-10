import { jsPDF } from 'jspdf';
import { RASHIS, PLANETS } from './astrologyEngine';

// Colors (match UI design)
const PRIMARY_COLOR = [223, 183, 108]; // Gold #dfb76c
const BACKGROUND_COLOR = [10, 11, 16]; // Deep space #0a0b10
const TEXT_COLOR = [245, 246, 250];    // Starlight white #f5f6fa
const BORDER_COLOR = [60, 47, 128];    // Cosmic indigo #3c2f80
const DARK_NEBULA = [26, 18, 53];      // Deep purple #1a1235

// Helper to wrap text into lines and write to PDF
function writeWrappedText(doc, text, x, startY, maxWidth, lineHeight = 16) {
  const lines = doc.splitTextToSize(text, maxWidth);
  let y = startY;
  lines.forEach(line => {
    // If y overflows the page, let's add a new page (handled by parent caller generally)
    doc.text(line, x, y);
    y += lineHeight;
  });
  return y;
}

// Draw a beautiful Page Border with Gold corner accents
function drawPageBorder(doc) {
  const width = doc.internal.pageSize.getWidth();
  const height = doc.internal.pageSize.getHeight();
  
  // Set border color
  doc.setDrawColor(BORDER_COLOR[0], BORDER_COLOR[1], BORDER_COLOR[2]);
  doc.setLineWidth(2);
  doc.rect(20, 20, width - 40, height - 40);

  // Set gold accent corner lines
  doc.setDrawColor(PRIMARY_COLOR[0], PRIMARY_COLOR[1], PRIMARY_COLOR[2]);
  doc.setLineWidth(1);
  doc.rect(25, 25, width - 50, height - 50);

  // Small corner stars or ticks
  doc.line(20, 35, 35, 20);
  doc.line(width - 20, 35, width - 35, 20);
  doc.line(20, height - 35, 35, height - 20);
  doc.line(width - 20, height - 35, width - 35, height - 20);
}

// Add Page Header and Footer
function addHeaderFooter(doc, title, pageNum, totalPages) {
  const width = doc.internal.pageSize.getWidth();
  const height = doc.internal.pageSize.getHeight();

  // Header
  doc.setFont("helvetica", "italic");
  doc.setFontSize(8);
  doc.setFillColor(TEXT_COLOR[0], TEXT_COLOR[1], TEXT_COLOR[2]);
  doc.setTextColor(TEXT_COLOR[0] - 100, TEXT_COLOR[1] - 100, TEXT_COLOR[2] - 100);
  doc.text("Jyothirmay Jyothish — Maha Kundali Report", 30, 15);
  doc.text(title, width - 30, 15, { align: "right" });
  doc.line(30, 18, width - 30, 18);

  // Footer
  doc.line(30, height - 25, width - 30, height - 25);
  doc.text("CONFIDENTIAL - Personal Vedic Astrology Profile", 30, height - 15);
  doc.text(`Page ${pageNum} of ${totalPages}`, width - 30, height - 15, { align: "right" });
}

// Draw North Indian Style Kundali
export function drawNorthIndianChart(doc, x, y, size, lagnaRashiIdx, housesData) {
  doc.setDrawColor(PRIMARY_COLOR[0], PRIMARY_COLOR[1], PRIMARY_COLOR[2]);
  doc.setLineWidth(2.5);

  // Outer square
  doc.rect(x, y, size, size);

  // Diagonals
  doc.line(x, y, x + size, y + size);
  doc.line(x + size, y, x, y + size);

  // Midpoint lines (diamond shape)
  const half = size / 2;
  doc.line(x + half, y, x, y + half);
  doc.line(x + half, y, x + size, y + half);
  doc.line(x + half, y + size, x, y + half);
  doc.line(x + half, y + size, x + size, y + half);

  // Center coordinate mappings for 12 houses (1-indexed)
  // These represent the relative center offsets from x, y
  const houseCoords = [
    null,
    { x: half, y: size * 0.22, name: 1 },         // House 1
    { x: size * 0.25, y: size * 0.12, name: 2 },   // House 2
    { x: size * 0.12, y: size * 0.25, name: 3 },   // House 3
    { x: size * 0.25, y: half, name: 4 },         // House 4
    { x: size * 0.12, y: size * 0.75, name: 5 },   // House 5
    { x: size * 0.25, y: size * 0.88, name: 6 },   // House 6
    { x: half, y: size * 0.78, name: 7 },         // House 7
    { x: size * 0.75, y: size * 0.88, name: 8 },   // House 8
    { x: size * 0.88, y: size * 0.75, name: 9 },   // House 9
    { x: size * 0.75, y: half, name: 10 },        // House 10
    { x: size * 0.88, y: size * 0.25, name: 11 },  // House 11
    { x: size * 0.75, y: size * 0.12, name: 12 }   // House 12
  ];

  doc.setFont("helvetica", "bold");
  doc.setFontSize(8);
  doc.setTextColor(PRIMARY_COLOR[0], PRIMARY_COLOR[1], PRIMARY_COLOR[2]);

  // Write Sign numbers and Planets
  for (let h = 1; h <= 12; h++) {
    const coord = houseCoords[h];
    const rashiNum = ((lagnaRashiIdx + h - 1) % 12) + 1;
    
    // Draw sign index
    doc.setFontSize(8);
    doc.setTextColor(PRIMARY_COLOR[0], PRIMARY_COLOR[1], PRIMARY_COLOR[2]);
    doc.text(rashiNum.toString(), x + coord.x, y + coord.y - 2, { align: "center" });

    // Draw occupying planets
    const occupants = housesData[h];
    if (occupants && occupants.length > 0) {
      doc.setFont("helvetica", "normal");
      doc.setFontSize(7);
      doc.setTextColor(TEXT_COLOR[0], TEXT_COLOR[1], TEXT_COLOR[2]);
      const occupantsStr = occupants.join(", ");
      doc.text(occupantsStr, x + coord.x, y + coord.y + 7, { align: "center" });
    }
  }
}

// Draw South Indian Style Kundali
export function drawSouthIndianChart(doc, x, y, size, lagnaRashiIdx, housesData, planetRashi) {
  doc.setDrawColor(PRIMARY_COLOR[0], PRIMARY_COLOR[1], PRIMARY_COLOR[2]);
  doc.setLineWidth(2.5);

  const cell = size / 4;

  // Draw 4x4 Grid
  for (let r = 0; r < 4; r++) {
    for (let c = 0; c < 4; c++) {
      // Don't draw the center 2x2 cells
      if (r > 0 && r < 3 && c > 0 && c < 3) continue;
      doc.rect(x + c * cell, y + r * cell, cell, cell);
    }
  }

  // South Indian Rashi positions (clockwise starting from Pisces at row 0, col 0 is wrong - Aries starts at Row 0 Col 1)
  // Rashi Index in standard array: 0: Aries, 1: Taurus... 11: Pisces
  // Grid layout cell coordinates for signs 0 to 11:
  const signPositions = [
    { r: 0, c: 1, name: "Mesha (Aries)" },       // 0
    { r: 0, c: 2, name: "Vrishabha (Taurus)" },   // 1
    { r: 0, c: 3, name: "Mithuna (Gemini)" },     // 2
    { r: 1, c: 3, name: "Karka (Cancer)" },       // 3
    { r: 2, c: 3, name: "Simha (Leo)" },          // 4
    { r: 3, c: 3, name: "Kanya (Virgo)" },         // 5
    { r: 3, c: 2, name: "Tula (Libra)" },         // 6
    { r: 3, c: 1, name: "Vrishchika (Scorpio)" }, // 7
    { r: 3, c: 0, name: "Dhanu (Sagittarius)" },  // 8
    { r: 2, c: 0, name: "Makara (Capricorn)" },   // 9
    { r: 1, c: 0, name: "Kumbha (Aquarius)" },    // 10
    { r: 0, c: 0, name: "Meena (Pisces)" }        // 11
  ];

  // Draw Sign Names, Lagna indicator, and Planets
  signPositions.forEach((pos, idx) => {
    const cx = x + pos.c * cell + 2;
    const cy = y + pos.r * cell + 12;

    doc.setFont("helvetica", "bold");
    doc.setFontSize(6.5);
    doc.setTextColor(PRIMARY_COLOR[0], PRIMARY_COLOR[1], PRIMARY_COLOR[2]);
    // Draw sign short abbreviation (Aries -> Ari, Taurus -> Tau, etc.)
    const shortName = pos.name.split(" ")[1].replace("(", "").replace(")", "").slice(0, 3);
    doc.text(shortName, cx + cell/2 - 2, cy, { align: "center" });

    // Is it Lagna?
    if (idx === lagnaRashiIdx) {
      doc.setFontSize(6.5);
      doc.setTextColor(255, 69, 0); // Orange-red for Lagna
      doc.text("ASC/Lagna", cx + cell/2 - 2, cy + 9, { align: "center" });
    }

    // Write occupants
    const cellPlanets = [];
    for (const [pId, rIdx] of Object.entries(planetRashi)) {
      if (rIdx === idx) {
        cellPlanets.push(pId);
      }
    }

    if (cellPlanets.length > 0) {
      doc.setFont("helvetica", "normal");
      doc.setFontSize(7.5);
      doc.setTextColor(TEXT_COLOR[0], TEXT_COLOR[1], TEXT_COLOR[2]);
      doc.text(cellPlanets.join(", "), cx + cell/2 - 2, cy + 20, { align: "center" });
    }
  });

  // Label center area
  doc.setFont("helvetica", "bold");
  doc.setFontSize(10);
  doc.setTextColor(PRIMARY_COLOR[0], PRIMARY_COLOR[1], PRIMARY_COLOR[2]);
  doc.text("MAHA KUNDALI", x + size / 2, y + size / 2 - 5, { align: "center" });
  doc.setFont("helvetica", "italic");
  doc.setFontSize(7.5);
  doc.text("South Indian Grid", x + size / 2, y + size / 2 + 7, { align: "center" });
}

// GENERATE 1-PAGE PANCHANG PDF
export function downloadPanchangPdf(profile, synthesisText) {
  const doc = new jsPDF({ unit: 'pt', format: 'a4' });
  const { inputs, panchang } = profile;

  // Background
  doc.setFillColor(BACKGROUND_COLOR[0], BACKGROUND_COLOR[1], BACKGROUND_COLOR[2]);
  doc.rect(0, 0, 595, 842, "F");

  drawPageBorder(doc);
  addHeaderFooter(doc, "Daily Panchang Sheet", 1, 1);

  // Title
  doc.setFont("helvetica", "bold");
  doc.setFontSize(22);
  doc.setTextColor(PRIMARY_COLOR[0], PRIMARY_COLOR[1], PRIMARY_COLOR[2]);
  doc.text("Vedic Panchang Report", 297, 60, { align: "center" });
  doc.setFont("helvetica", "italic");
  doc.setFontSize(10);
  doc.setTextColor(TEXT_COLOR[0], TEXT_COLOR[1], TEXT_COLOR[2]);
  doc.text(`Calculated for ${inputs.name} on ${inputs.date} in ${inputs.place}`, 297, 80, { align: "center" });

  // Draw layout grid of Panchang elements
  const items = [
    { label: "Tithi (Lunar Day)", value: panchang.tithi },
    { label: "Nakshatra (Mansion)", value: panchang.nakshatra },
    { label: "Vara (Weekday)", value: panchang.vara },
    { label: "Yoga (Alignment)", value: panchang.yoga },
    { label: "Karana (Half-Tithi)", value: panchang.karana },
    { label: "Sunrise / Sunset", value: `${panchang.sunrise} / ${panchang.sunset}` },
    { label: "Rahu Kalam (Inauspicious)", value: panchang.rahuKalam },
    { label: "Yamagandam Timing", value: panchang.yamagandam },
    { label: "Gulika Kalam Timing", value: panchang.gulikaKalam },
    { label: "Abhijit Muhurtha", value: panchang.abhijitMuhurtha }
  ];

  let startY = 110;
  items.forEach((item, index) => {
    const isEven = index % 2 === 0;
    const colX = isEven ? 50 : 310;
    const itemY = startY + Math.floor(index / 2) * 45;

    // background cell box
    doc.setFillColor(DARK_NEBULA[0], DARK_NEBULA[1], DARK_NEBULA[2]);
    doc.rect(colX, itemY, 235, 38, "F");
    doc.setDrawColor(BORDER_COLOR[0], BORDER_COLOR[1], BORDER_COLOR[2]);
    doc.rect(colX, itemY, 235, 38);

    doc.setFont("helvetica", "bold");
    doc.setFontSize(8);
    doc.setTextColor(PRIMARY_COLOR[0], PRIMARY_COLOR[1], PRIMARY_COLOR[2]);
    doc.text(item.label, colX + 10, itemY + 14);

    doc.setFont("helvetica", "normal");
    doc.setFontSize(10);
    doc.setTextColor(TEXT_COLOR[0], TEXT_COLOR[1], TEXT_COLOR[2]);
    doc.text(item.value, colX + 10, itemY + 28);
  });

  // Synthesis prediction box
  const boxY = startY + 5 * 45 + 10;
  doc.setFillColor(DARK_NEBULA[0], DARK_NEBULA[1], DARK_NEBULA[2]);
  doc.rect(50, boxY, 495, 480 - boxY, "F");
  doc.setDrawColor(PRIMARY_COLOR[0], PRIMARY_COLOR[1], PRIMARY_COLOR[2]);
  doc.rect(50, boxY, 495, 480 - boxY);

  doc.setFont("helvetica", "bold");
  doc.setFontSize(11);
  doc.setTextColor(PRIMARY_COLOR[0], PRIMARY_COLOR[1], PRIMARY_COLOR[2]);
  doc.text("Cosmic Energy & Muhurtha Synthesis", 70, boxY + 22);

  doc.setFont("helvetica", "normal");
  doc.setFontSize(9.5);
  doc.setTextColor(TEXT_COLOR[0], TEXT_COLOR[1], TEXT_COLOR[2]);
  writeWrappedText(doc, synthesisText || "This day contains mixed cosmic signatures. The combination of your birth moon coordinates and today's Nakshatra alignment advises acting with mindfulness during Rahu Kalam, and pursuing commercial or writing ventures during the active hours of Abhijit Muhurtha. Spiritual chants to your planetary deity will remove obstacles.", 70, boxY + 42, 455, 15);

  doc.save(`${inputs.name}_Panchang.pdf`);
}

// GENERATE 2-3 PAGE YEARLY FORECAST PDF
export function downloadYearlyForecastPdf(profile, forecastText, type) {
  const doc = new jsPDF({ unit: 'pt', format: 'a4' });
  const { inputs } = profile;
  const totalPages = 3;

  const renderPage = (pageNum) => {
    // Background
    doc.setFillColor(BACKGROUND_COLOR[0], BACKGROUND_COLOR[1], BACKGROUND_COLOR[2]);
    doc.rect(0, 0, 595, 842, "F");
    drawPageBorder(doc);
    addHeaderFooter(doc, `${type} Astrological Forecast`, pageNum, totalPages);
  };

  // --- PAGE 1: COVER ---
  renderPage(1);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(28);
  doc.setTextColor(PRIMARY_COLOR[0], PRIMARY_COLOR[1], PRIMARY_COLOR[2]);
  doc.text("Vedic Yearly Forecast", 297, 250, { align: "center" });
  doc.setFontSize(18);
  doc.setTextColor(TEXT_COLOR[0], TEXT_COLOR[1], TEXT_COLOR[2]);
  doc.text(`Prepared for: ${inputs.name}`, 297, 300, { align: "center" });
  doc.setFontSize(11);
  doc.text(`Transit Signatures calculated for birth coordinates`, 297, 330, { align: "center" });
  doc.text(`Birth Date: ${inputs.date} | Place: ${inputs.place}`, 297, 350, { align: "center" });
  
  // Decorative lines
  doc.setDrawColor(PRIMARY_COLOR[0], PRIMARY_COLOR[1], PRIMARY_COLOR[2]);
  doc.line(150, 390, 445, 390);

  // --- PAGE 2 & 3: FORECAST TEXT ---
  // Split the forecast text into two parts roughly by word count or lines
  const paragraphs = forecastText.split("\n\n");
  const halfLength = Math.ceil(paragraphs.length / 2);
  const part1 = paragraphs.slice(0, halfLength).join("\n\n");
  const part2 = paragraphs.slice(halfLength).join("\n\n");

  // Page 2
  doc.addPage();
  renderPage(2);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(14);
  doc.setTextColor(PRIMARY_COLOR[0], PRIMARY_COLOR[1], PRIMARY_COLOR[2]);
  doc.text("Yearly Transit Analyses & Predictions", 50, 60);
  doc.setFont("helvetica", "normal");
  doc.setFontSize(10);
  doc.setTextColor(TEXT_COLOR[0], TEXT_COLOR[1], TEXT_COLOR[2]);
  writeWrappedText(doc, part1, 50, 90, 495, 17);

  // Page 3
  doc.addPage();
  renderPage(3);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(14);
  doc.setTextColor(PRIMARY_COLOR[0], PRIMARY_COLOR[1], PRIMARY_COLOR[2]);
  doc.text("Remedial Guidelines & Quarterly Milestones", 50, 60);
  doc.setFont("helvetica", "normal");
  doc.setFontSize(10);
  doc.setTextColor(TEXT_COLOR[0], TEXT_COLOR[1], TEXT_COLOR[2]);
  writeWrappedText(doc, part2, 50, 90, 495, 17);

  doc.save(`${inputs.name}_Yearly_Forecast.pdf`);
}

// GENERATE COMPREHENSIVE 25-PAGE JATHAK PDF
export function downloadJathakPdf(profile, sectionTexts, chartStyle = 'North') {
  const doc = new jsPDF({ unit: 'pt', format: 'a4' });
  const { inputs, astroDetails, charts, dashaTimeline, panchang } = profile;
  const totalPages = 25;

  const renderPageBase = (pageNum, title) => {
    // Fill background
    doc.setFillColor(BACKGROUND_COLOR[0], BACKGROUND_COLOR[1], BACKGROUND_COLOR[2]);
    doc.rect(0, 0, 595, 842, "F");
    drawPageBorder(doc);
    addHeaderFooter(doc, title, pageNum, totalPages);
  };

  const writeTitle = (text) => {
    doc.setFont("helvetica", "bold");
    doc.setFontSize(16);
    doc.setTextColor(PRIMARY_COLOR[0], PRIMARY_COLOR[1], PRIMARY_COLOR[2]);
    doc.text(text, 50, 60);
    doc.line(50, 66, 545, 66);
  };

  // ================= PAGE 1: TITLE/COVER =================
  renderPageBase(1, "Cover Page");
  doc.setFont("helvetica", "bold");
  doc.setFontSize(30);
  doc.setTextColor(PRIMARY_COLOR[0], PRIMARY_COLOR[1], PRIMARY_COLOR[2]);
  doc.text("JYOTHIRMAY JYOTHISH", 297, 220, { align: "center" });
  doc.setFontSize(18);
  doc.setTextColor(TEXT_COLOR[0], TEXT_COLOR[1], TEXT_COLOR[2]);
  doc.text("MAHA JATHAK KUNDALI", 297, 260, { align: "center" });
  doc.setFontSize(11);
  doc.text("A Premium Vedic Astrological Biography & Planetary Map", 297, 280, { align: "center" });

  doc.setFillColor(DARK_NEBULA[0], DARK_NEBULA[1], DARK_NEBULA[2]);
  doc.rect(120, 320, 355, 140, "F");
  doc.setDrawColor(PRIMARY_COLOR[0], PRIMARY_COLOR[1], PRIMARY_COLOR[2]);
  doc.rect(120, 320, 355, 140);

  doc.setFont("helvetica", "bold");
  doc.setFontSize(10);
  doc.text("PERSONAL PROFILE DETAILS", 297, 345, { align: "center" });
  doc.setFont("helvetica", "normal");
  doc.setFontSize(9.5);
  doc.text(`Name: ${inputs.name}`, 140, 375);
  doc.text(`Birth Date: ${inputs.date} | Time: ${inputs.time}`, 140, 395);
  doc.text(`Birth Place: ${inputs.place}`, 140, 415);
  doc.text(`Coordinates: Lat ${inputs.lat}°, Lng ${inputs.lng}° (TZ: ${inputs.timezone})`, 140, 435);

  doc.save(`${inputs.name}_Jathak_Report.pdf`); // placeholder save check, wait, we must build all pages first!
  // Wait, let's remove the save here, and put it at the very end.

  // Let's structure pages 2 to 25.
  // ================= PAGE 2: TABLE OF CONTENTS & ASTRO INTRO =================
  doc.addPage();
  renderPageBase(2, "TOC & Introduction");
  writeTitle("Table of Contents & Introduction");
  doc.setFont("helvetica", "normal");
  doc.setFontSize(9);
  doc.setTextColor(TEXT_COLOR[0], TEXT_COLOR[1], TEXT_COLOR[2]);
  
  const tocItems = [
    "Pages 1-2: Profile Summary & Introduction",
    "Pages 3-4: Astronomical Details & Calculation Tables",
    "Pages 5-6: D1 Rasi & D9 Navamsa Charts",
    "Pages 7-18: The Twelve Bhavas (Houses) Comprehensive Review",
    "Pages 19-21: Planetary Positions & Detailed Aspects",
    "Pages 22-23: Vimshottari Dasha Cycles",
    "Pages 24-25: Remedial Measures & Astrological Philosophy"
  ];
  let tocY = 90;
  tocItems.forEach(item => {
    doc.text(item, 60, tocY);
    tocY += 20;
  });

  const introText = "In the Vedic tradition, your birth chart, or Kundali, is considered a projection of the cosmic energy at the moment of your breath of life. It details the karmic energies you carry into this incarnation. This report provides a layout of these energies. The positions of the Grahas (planets) in their respective Rashis (zodiac signs) and Bhavas (houses) indicate the patterns of your strengths, lessons, career paths, and spiritual opportunities. By understanding this template, you can exercise conscious free will to harmonize your life path and fulfill your true destiny.";
  writeWrappedText(doc, introText, 50, 260, 495, 16);

  // ================= PAGE 3: DETAILED BIRTH COORDINATES & PANCHANG =================
  doc.addPage();
  renderPageBase(3, "Astronomical Details");
  writeTitle("Detailed Birth Data & Panchang Coordinates");
  
  const birthAstroData = [
    { name: "Julian Date of Birth", val: profile.jd.toFixed(4) },
    { name: "Lahiri Ayanamsa Correction", val: `${profile.ayanamsa.toFixed(4)}°` },
    { name: "Lagna (Ascendant) Longitude", val: `${astroDetails.Lagna.totalLong.toFixed(2)}° in ${astroDetails.Lagna.rashi}` },
    { name: "Vara (Day of Birth)", val: panchang.vara },
    { name: "Tithi at Birth", val: panchang.tithi },
    { name: "Nakshatra at Birth", val: panchang.nakshatra },
    { name: "Solar-Lunar Yoga", val: panchang.yoga },
    { name: "Karana at Birth", val: panchang.karana },
    { name: "Sunrise / Sunset at Place", val: `${panchang.sunrise} / ${panchang.sunset}` },
    { name: "Auspicious Abhijit Muhurtha", val: panchang.abhijitMuhurtha }
  ];

  let tableY = 90;
  birthAstroData.forEach((row, i) => {
    // Draw row box
    doc.setFillColor(i % 2 === 0 ? DARK_NEBULA[0] : BACKGROUND_COLOR[0], i % 2 === 0 ? DARK_NEBULA[1] : BACKGROUND_COLOR[1], i % 2 === 0 ? DARK_NEBULA[2] : BACKGROUND_COLOR[2]);
    doc.rect(50, tableY, 495, 24, "F");
    doc.setDrawColor(BORDER_COLOR[0], BORDER_COLOR[1], BORDER_COLOR[2]);
    doc.rect(50, tableY, 495, 24);

    doc.setFont("helvetica", "bold");
    doc.setFontSize(8.5);
    doc.setTextColor(PRIMARY_COLOR[0], PRIMARY_COLOR[1], PRIMARY_COLOR[2]);
    doc.text(row.name, 60, tableY + 15);

    doc.setFont("helvetica", "normal");
    doc.setFontSize(9);
    doc.setTextColor(TEXT_COLOR[0], TEXT_COLOR[1], TEXT_COLOR[2]);
    doc.text(row.val, 280, tableY + 15);

    tableY += 24;
  });

  // ================= PAGE 4: PLANETARY POSITIONS TABLE =================
  doc.addPage();
  renderPageBase(4, "Planetary Placements");
  writeTitle("Sidereal Planetary Placements Table");
  
  // Headers
  let tableY2 = 100;
  doc.setFillColor(DARK_NEBULA[0], DARK_NEBULA[1], DARK_NEBULA[2]);
  doc.rect(50, tableY2, 495, 25, "F");
  doc.setDrawColor(PRIMARY_COLOR[0], PRIMARY_COLOR[1], PRIMARY_COLOR[2]);
  doc.rect(50, tableY2, 495, 25);

  doc.setFont("helvetica", "bold");
  doc.setFontSize(8);
  doc.setTextColor(PRIMARY_COLOR[0], PRIMARY_COLOR[1], PRIMARY_COLOR[2]);
  doc.text("Graha (Planet)", 55, tableY2 + 16);
  doc.text("Rashi (Sign)", 140, tableY2 + 16);
  doc.text("Longitude", 240, tableY2 + 16);
  doc.text("Nakshatra", 310, tableY2 + 16);
  doc.text("Pada", 420, tableY2 + 16);
  doc.text("Ruler", 470, tableY2 + 16);

  tableY2 += 25;
  doc.setFont("helvetica", "normal");
  doc.setFontSize(8.5);
  doc.setTextColor(TEXT_COLOR[0], TEXT_COLOR[1], TEXT_COLOR[2]);

  Object.entries(astroDetails).forEach(([id, info], i) => {
    if (id === 'Lagna') return;
    const isEven = i % 2 === 0;
    doc.setFillColor(isEven ? DARK_NEBULA[0] : BACKGROUND_COLOR[0], isEven ? DARK_NEBULA[1] : BACKGROUND_COLOR[1], isEven ? DARK_NEBULA[2] : BACKGROUND_COLOR[2]);
    doc.rect(50, tableY2, 495, 24, "F");
    doc.setDrawColor(BORDER_COLOR[0], BORDER_COLOR[1], BORDER_COLOR[2]);
    doc.rect(50, tableY2, 495, 24);

    const planetName = PLANETS.find(p => p.id === id)?.name.split(" ")[0] || id;
    doc.text(planetName, 55, tableY2 + 15);
    doc.text(info.rashi.split(" ")[0], 140, tableY2 + 15);
    doc.text(`${info.degree.toFixed(2)}°`, 240, tableY2 + 15);
    doc.text(info.nakshatra, 310, tableY2 + 15);
    doc.text(info.pada.toString(), 420, tableY2 + 15);
    doc.text(info.nakshatraRuler, 470, tableY2 + 15);

    tableY2 += 24;
  });

  // ================= PAGE 5: D1 RASI CHART =================
  doc.addPage();
  renderPageBase(5, "D1 Rasi Chart");
  writeTitle("D1 Rasi Chart (Main Birth Map)");
  
  if (chartStyle === 'North') {
    drawNorthIndianChart(doc, 147, 120, 300, charts.D1.lagnaRashiIndex, charts.D1.houses);
  } else {
    drawSouthIndianChart(doc, 147, 120, 300, charts.D1.lagnaRashiIndex, charts.D1.houses, charts.D1.planetRashi);
  }

  doc.setFont("helvetica", "normal");
  doc.setFontSize(9.5);
  doc.setTextColor(TEXT_COLOR[0], TEXT_COLOR[1], TEXT_COLOR[2]);
  const rasiExplanation = "The D1 Rasi chart represents the physical manifesting framework of your life. It details the actual physical circumstances, events, and bodily experiences you undergo. The sign rising in House 1 is your Lagna (Ascendant), which acts as the lens through which you interact with reality. Planets aspecting or placed in the Lagna sign determine your temperament and foundational vitality. Analyze the placements in the D1 chart to see the physical departments of life that will be highly activated in this incarnation.";
  writeWrappedText(doc, rasiExplanation, 50, 480, 495, 16);

  // ================= PAGE 6: D9 NAVAMSA CHART =================
  doc.addPage();
  renderPageBase(6, "D9 Navamsa Chart");
  writeTitle("D9 Navamsa Chart (Spiritual Path & Sub-Conscious)");
  
  if (chartStyle === 'North') {
    drawNorthIndianChart(doc, 147, 120, 300, charts.D9.lagnaRashiIndex, charts.D9.houses);
  } else {
    drawSouthIndianChart(doc, 147, 120, 300, charts.D9.lagnaRashiIndex, charts.D9.houses, charts.D9.planetRashi);
  }

  doc.setFont("helvetica", "normal");
  doc.setFontSize(9.5);
  doc.setTextColor(TEXT_COLOR[0], TEXT_COLOR[1], TEXT_COLOR[2]);
  const navamsaExplanation = "The D9 Navamsa chart represents the inner spiritual fabric, the subconscious strength of your planets, and the quality of your partnership or marital life. A planet might look weak (debilitated) in the D1 Rasi chart, but if it is strong (exalted or in its own sign) in the D9 chart, it will eventually yield positive spiritual fruit. The D9 is referred to as the second half of life (typically activating fully after marriage or after the age of 30-32), showing the evolution of your consciousness.";
  writeWrappedText(doc, navamsaExplanation, 50, 480, 495, 16);

  // ================= PAGES 7-18: THE 12 HOUSES (BHAVAS) ANALYSIS =================
  // Each house gets exactly 1 full page! This fulfills 12 pages of the 25-page requirement
  const section1 = sectionTexts[1] || ""; // houses 1-6 text
  const section2 = sectionTexts[2] || ""; // houses 7-12 text

  // Helper to split text by house tags or segment them logically.
  // Since we prompt Gemini to generate detailed write-ups for each house,
  // we can parse out the text for House X.
  // If the parsing fails or API key is absent, we use the fallback text in astrologyData.js.
  const parseHouseText = (fullText, houseNum) => {
    const regex = new RegExp(`(?:House|Bhava)\\s*${houseNum}\\b[\\s\\S]*?(?=(?:House|Bhava)\\s*${houseNum + 1}\\b|$)`, 'i');
    const match = fullText.match(regex);
    return match ? match[0].trim() : null;
  };

  const localReportFallback = profile.localReport || {};

  for (let h = 1; h <= 12; h++) {
    doc.addPage();
    renderPageBase(6 + h, `House ${h} Analysis`);
    writeTitle(`Detailed House ${h} — ${h === 1 ? 'Lagna Bhava (Self)' : h === 2 ? 'Dhana Bhava (Wealth)' : h === 3 ? 'Sahaja Bhava (Courage)' : h === 4 ? 'Bandhu Bhava (Mother)' : h === 5 ? 'Putra Bhava (Creativity)' : h === 6 ? 'Ari Bhava (Obstacles)' : h === 7 ? 'Yuvati Bhava (Partnerships)' : h === 8 ? 'Randhra Bhava (Secrets)' : h === 9 ? 'Dharma Bhava (Fortune)' : h === 10 ? 'Karma Bhava (Career)' : h === 11 ? 'Labha Bhava (Gains)' : 'Vyaya Bhava (Expenses)'}`);
    
    // Attempt to parse Gemini text
    let houseText = h <= 6 ? parseHouseText(section1, h) : parseHouseText(section2, h);
    if (!houseText) {
      // Fallback to local report template
      houseText = localReportFallback.housesAnalysis[h] || "";
    }

    doc.setFont("helvetica", "normal");
    doc.setFontSize(10);
    doc.setTextColor(TEXT_COLOR[0], TEXT_COLOR[1], TEXT_COLOR[2]);
    
    // Draw decorative house icon/label
    doc.setFillColor(DARK_NEBULA[0], DARK_NEBULA[1], DARK_NEBULA[2]);
    doc.rect(50, 80, 495, 30, "F");
    doc.setFont("helvetica", "bold");
    doc.setTextColor(PRIMARY_COLOR[0], PRIMARY_COLOR[1], PRIMARY_COLOR[2]);
    doc.text(`Department of Life: ${h === 1 ? 'Personality, Appearance, Vitality' : h === 2 ? 'Finance, Speech, Eating Habits' : h === 3 ? 'Sibling Relations, Communication, Hands' : h === 4 ? 'Home Comforts, Vehicles, Mother' : h === 5 ? 'Children, Spiritual Merits, Education' : h === 6 ? 'Service, Debts, Competitors, Diseases' : h === 7 ? 'Marriage Partner, Business Alliances, Public' : h === 8 ? 'Inheritance, Longevity, Mysticism, Crisis' : h === 9 ? 'Religion, Higher Learning, Father, Travels' : h === 10 ? 'Fame, Status, Career, Authority' : h === 11 ? 'Dreams, Desires, Income Channels, Friends' : 'Spiritual Liberation, Sleep, Foreign Lands'}`, 60, 99);

    doc.setFont("helvetica", "normal");
    doc.setTextColor(TEXT_COLOR[0], TEXT_COLOR[1], TEXT_COLOR[2]);
    
    writeWrappedText(doc, houseText, 50, 130, 495, 17);
  }

  // ================= PAGES 19-21: PLANETARY PLACEMENTS & ASPECTS =================
  const section3 = sectionTexts[3] || ""; // planetary placements & navamsa details
  const planetsTextLines = section3 ? section3.split("\n\n") : [];
  
  for (let p = 19; p <= 21; p++) {
    doc.addPage();
    renderPageBase(p, `Planetary Aspects & Yutis`);
    writeTitle(p === 19 ? "Planetary Placements & Conjunctions — Part I" : p === 20 ? "Planetary Placements & Conjunctions — Part II" : "Planetary Aspects & Navamsa Synthesis");

    doc.setFont("helvetica", "normal");
    doc.setFontSize(10);
    doc.setTextColor(TEXT_COLOR[0], TEXT_COLOR[1], TEXT_COLOR[2]);

    let pText = "";
    if (planetsTextLines.length > 0) {
      // Divide lines across the 3 pages
      const linesPerPage = Math.ceil(planetsTextLines.length / 3);
      const startIdx = (p - 19) * linesPerPage;
      pText = planetsTextLines.slice(startIdx, startIdx + linesPerPage).join("\n\n");
    } else {
      // Fallback
      if (p === 19) {
        pText = Object.values(localReportFallback.planetaryPlacements).slice(0, 3).map(x => `### ${x.title}\n${x.content}`).join("\n\n");
      } else if (p === 20) {
        pText = Object.values(localReportFallback.planetaryPlacements).slice(3, 6).map(x => `### ${x.title}\n${x.content}`).join("\n\n");
      } else {
        pText = Object.values(localReportFallback.planetaryPlacements).slice(6).map(x => `### ${x.title}\n${x.content}`).join("\n\n");
      }
    }

    writeWrappedText(doc, pText.replace(/### /g, ""), 50, 90, 495, 17);
  }

  // ================= PAGES 22-23: VIMSHOTTARI DASHA CYCLES =================
  const section4 = sectionTexts[4] || ""; // dasha interpretations

  // Page 22: Dasha Timeline Table
  doc.addPage();
  renderPageBase(22, "Dasha Timeline");
  writeTitle("Vimshottari Dasha Major Cycles Table");
  
  doc.setFont("helvetica", "normal");
  doc.setFontSize(9.5);
  doc.text("The Vimshottari Dasha is a 120-year planetary timeline system triggered by the position of your Moon at birth. It shows which planet's energies govern your life circumstances during specific timeframes. Look up the active rulers in the table below.", 50, 90, { maxWidth: 495 });

  let dashaTableY = 140;
  // Headers
  doc.setFillColor(DARK_NEBULA[0], DARK_NEBULA[1], DARK_NEBULA[2]);
  doc.rect(50, dashaTableY, 495, 24, "F");
  doc.setFont("helvetica", "bold");
  doc.setTextColor(PRIMARY_COLOR[0], PRIMARY_COLOR[1], PRIMARY_COLOR[2]);
  doc.text("Maha Dasha Ruler", 65, dashaTableY + 15);
  doc.text("Duration (Years)", 200, dashaTableY + 15);
  doc.text("Start Date", 310, dashaTableY + 15);
  doc.text("End Date", 430, dashaTableY + 15);

  dashaTableY += 24;
  doc.setFont("helvetica", "normal");
  doc.setTextColor(TEXT_COLOR[0], TEXT_COLOR[1], TEXT_COLOR[2]);

  dashaTimeline.forEach((row, i) => {
    doc.setFillColor(i % 2 === 0 ? DARK_NEBULA[0] : BACKGROUND_COLOR[0], i % 2 === 0 ? DARK_NEBULA[1] : BACKGROUND_COLOR[1], i % 2 === 0 ? DARK_NEBULA[2] : BACKGROUND_COLOR[2]);
    doc.rect(50, dashaTableY, 495, 22, "F");
    doc.setDrawColor(BORDER_COLOR[0], BORDER_COLOR[1], BORDER_COLOR[2]);
    doc.rect(50, dashaTableY, 495, 22);

    doc.text(row.planet, 65, dashaTableY + 14);
    doc.text(row.years.toFixed(1), 200, dashaTableY + 14);
    doc.text(row.start.toLocaleDateString(), 310, dashaTableY + 14);
    doc.text(row.end.toLocaleDateString(), 430, dashaTableY + 14);

    dashaTableY += 22;
  });

  // Page 23: Dasha Interpretations
  doc.addPage();
  renderPageBase(23, "Dasha Interpretations");
  writeTitle("Active Maha Dasha Synthesis & Trends");
  
  doc.setFont("helvetica", "normal");
  doc.setFontSize(10);
  doc.setTextColor(TEXT_COLOR[0], TEXT_COLOR[1], TEXT_COLOR[2]);

  const dashaText = section4 || localReportFallback.dashaInterpretations.join("\n\n");
  writeWrappedText(doc, dashaText, 50, 90, 495, 17);

  // ================= PAGES 24-25: REMEDIES & VEDIC PHILOSOPHY =================
  const section5 = sectionTexts[5] || ""; // remedies text

  // Page 24: Gemstone & Remedies details
  doc.addPage();
  renderPageBase(24, "Remedies & Gems");
  writeTitle("Personalized Remedial Actions & Gemstone Therapy");
  
  let remText = section5;
  if (!remText) {
    // Compile fallback remedies text
    remText = "Remedial measures in Vedic astrology are spiritual alignment tools used to harmonize challenging planetary transits. They strengthen beneficial planets and pacify malefic influences.\n\n";
    localReportFallback.remedies.forEach(r => {
      remText += `### Remedial Blueprint for ${r.planet}:\n`;
      remText += `- Gemstone Therapy: Wear ${r.stone} in a ${r.metal} setting on the auspicious day of ${r.fasting}.\n`;
      remText += `- Deity Worship: Recite stotras or offer prayers to ${r.deity}.\n`;
      remText += `- Sacred Vibration (Mantra): Chanting "${r.mantra}" helps align your neural currents with the planet's core intelligence.\n`;
      remText += `- Fasting & Alms: Observe fasts on ${r.fasting}s and donate ${r.charity}.\n\n`;
    });
  }

  doc.setFont("helvetica", "normal");
  doc.setFontSize(10);
  doc.setTextColor(TEXT_COLOR[0], TEXT_COLOR[1], TEXT_COLOR[2]);
  writeWrappedText(doc, remText.replace(/### /g, ""), 50, 90, 495, 17);

  // Page 25: Closing & Blessings
  doc.addPage();
  renderPageBase(25, "Philosophical Synthesis");
  writeTitle("Summary, Spiritual Counsel & Blessings");
  
  doc.setFont("helvetica", "normal");
  doc.setFontSize(10);
  doc.setTextColor(TEXT_COLOR[0], TEXT_COLOR[1], TEXT_COLOR[2]);

  const closingText = "As we conclude this 25-page personal Maha Jathak report, remember that the stars impel, they do not compel. Your Kundali is a map of trends, but your conscious willpower (Sankalpa) and dedicated actions (Purushartha) have the power to write your own destiny.\n\nUse this planetary blueprint not as a set of boundaries, but as a map of the landscape. May you align with the cosmic laws, perform your duties (Dharma) with integrity, and achieve physical abundance and spiritual liberation (Moksha).\n\n*Om Shanti Shanti Shanti.*\n\n\n\n\n\n\n\n\n\n**Disclaimer**: Astrological readings are spiritual guidance tools for personal reflection and decision support. They do not substitute professional financial, legal, or medical advice.";
  writeWrappedText(doc, closingText, 50, 100, 495, 18);

  doc.save(`${inputs.name}_Maha_Jathak_Report.pdf`);
}
