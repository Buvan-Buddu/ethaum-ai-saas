const { PDFDocument, StandardFonts, rgb } = require('pdf-lib');

function fmt(n) {
  const num = Number(n || 0);
  return Number.isFinite(num) ? num.toFixed(2) : '0.00';
}

async function generateStartupReportPdf({ startup, avgRating }) {
  const pdfDoc = await PDFDocument.create();
  const page = pdfDoc.addPage([612, 792]);
  const font = await pdfDoc.embedFont(StandardFonts.Helvetica);
  const fontBold = await pdfDoc.embedFont(StandardFonts.HelveticaBold);

  const margin = 48;
  let y = 792 - margin;

  page.drawText('EthAum.ai — Credibility Report', {
    x: margin,
    y,
    size: 18,
    font: fontBold,
    color: rgb(0.12, 0.12, 0.12),
  });
  y -= 28;

  page.drawText(`Startup: ${startup.name}`, { x: margin, y, size: 14, font: fontBold, color: rgb(0.15, 0.15, 0.15) });
  y -= 18;
  page.drawText(`Category: ${startup.category}`, { x: margin, y, size: 11, font, color: rgb(0.25, 0.25, 0.25) });
  y -= 16;
  page.drawText(`ARR Range: ${startup.arr_range}`, { x: margin, y, size: 11, font, color: rgb(0.25, 0.25, 0.25) });
  y -= 16;
  page.drawText(`Score: ${startup.score}  |  Badge: ${startup.badge}  |  Avg Rating: ${fmt(avgRating)}`, {
    x: margin,
    y,
    size: 11,
    font,
    color: rgb(0.25, 0.25, 0.25),
  });

  y -= 28;
  page.drawText('Radar Metrics', { x: margin, y, size: 13, font: fontBold, color: rgb(0.15, 0.15, 0.15) });
  y -= 18;

  const metrics = [
    { label: 'Vision', value: Number(startup.vision || 0) },
    { label: 'Execution', value: Number(startup.execution || 0) },
    { label: 'Engagement', value: Number(startup.engagement_score || 0) },
    { label: 'Rating (0-100)', value: Math.round(Number(avgRating || 0) * 20) },
  ];

  const barWidth = 360;
  for (const m of metrics) {
    page.drawText(`${m.label}: ${m.value}`, { x: margin, y, size: 11, font, color: rgb(0.25, 0.25, 0.25) });
    const x0 = margin + 140;
    const w = Math.max(0, Math.min(barWidth, (m.value / 100) * barWidth));
    page.drawRectangle({ x: x0, y: y - 3, width: barWidth, height: 10, color: rgb(0.92, 0.92, 0.92) });
    page.drawRectangle({ x: x0, y: y - 3, width: w, height: 10, color: rgb(0.54, 0.36, 0.96) });
    y -= 20;
  }

  y -= 10;
  page.drawText('Summary', { x: margin, y, size: 13, font: fontBold, color: rgb(0.15, 0.15, 0.15) });
  y -= 16;

  const summary =
    startup.badge === 'Leader'
      ? 'This startup demonstrates strong execution and market positioning with a high credibility score.'
      : startup.badge === 'Visionary'
        ? 'This startup shows strong vision and promising traction, with room to improve consistency of execution.'
        : startup.badge === 'Challenger'
          ? 'This startup is competitive and improving; focus on raising engagement and proof points to climb tiers.'
          : 'This startup is emerging; build stronger traction and collect credible enterprise reviews to increase confidence.';

  const wrapped = wrapText(summary, 80);
  for (const line of wrapped) {
    page.drawText(line, { x: margin, y, size: 11, font, color: rgb(0.25, 0.25, 0.25) });
    y -= 14;
  }

  return pdfDoc.save();
}

function wrapText(text, maxChars) {
  const words = String(text).split(/\s+/);
  const lines = [];
  let cur = '';
  for (const w of words) {
    const next = cur ? `${cur} ${w}` : w;
    if (next.length > maxChars) {
      lines.push(cur);
      cur = w;
    } else {
      cur = next;
    }
  }
  if (cur) lines.push(cur);
  return lines;
}

module.exports = { generateStartupReportPdf };
