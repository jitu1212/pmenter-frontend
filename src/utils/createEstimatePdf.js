import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";

const NAVY = [11, 31, 58];
const AMBER = [232, 145, 58];
const MUTED = [91, 101, 115];
const LINE = [226, 230, 236];

const formatInr = (value) =>
  `Rs. ${Number(value || 0).toLocaleString("en-IN")}`;

function drawFooter(doc, pageWidth, marginX) {
  const pageHeight = doc.internal.pageSize.getHeight();
  const footerY = pageHeight - 20;

  doc.setFillColor(247, 248, 250);
  doc.rect(0, footerY, pageWidth, 20, "F");
  doc.setDrawColor(...LINE);
  doc.line(0, footerY, pageWidth, footerY);

  doc.setTextColor(...NAVY);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(9);
  doc.text("Ready for a free site visit?", marginX, footerY + 8);
  doc.setFont("helvetica", "normal");
  doc.setFontSize(8);
  doc.setTextColor(...MUTED);
  doc.text(
    "Call 9173286204 / 9429632019  ·  pmpainters.in  ·  pmenterprises.painters@gmail.com",
    marginX,
    footerY + 14
  );

  doc.setFont("helvetica", "bold");
  doc.setTextColor(...AMBER);
  doc.setFontSize(8.5);
  doc.text("Give Your Walls a New Life!", pageWidth - marginX, footerY + 11, {
    align: "right",
  });
}

function ensureSpace(doc, y, needed, pageWidth, marginX, contentTop = 20) {
  const pageHeight = doc.internal.pageSize.getHeight();
  const maxY = pageHeight - 28; // leave room for footer
  if (y + needed <= maxY) return y;

  drawFooter(doc, pageWidth, marginX);
  doc.addPage();

  // Mini header on continuation page
  doc.setFillColor(...NAVY);
  doc.rect(0, 0, pageWidth, 12, "F");
  doc.setFillColor(...AMBER);
  doc.rect(0, 12, pageWidth, 1.2, "F");
  doc.setTextColor(255, 255, 255);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(9);
  doc.text("PM Painters — Estimate notes (continued)", marginX, 8);

  return contentTop + 8;
}

/**
 * Builds a customer-friendly Rate Card 2026 estimate PDF.
 */
export function createEstimatePdf({
  result,
  spaceType,
  customerName = "",
  customerPhone = "",
  logoDataUrl,
}) {
  const doc = new jsPDF({ unit: "mm", format: "a4" });
  const pageWidth = doc.internal.pageSize.getWidth();
  const pageHeight = doc.internal.pageSize.getHeight();
  const marginX = 16;
  const contentWidth = pageWidth - marginX * 2;
  const estimateNo = `EST-${Date.now().toString().slice(-6)}`;
  const date = new Date().toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
  const validTill = new Date(
    Date.now() + 15 * 24 * 60 * 60 * 1000
  ).toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });

  // Top brand bar
  doc.setFillColor(...NAVY);
  doc.rect(0, 0, pageWidth, 26, "F");
  doc.setFillColor(...AMBER);
  doc.rect(0, 26, pageWidth, 1.5, "F");

  if (logoDataUrl) {
    try {
      doc.addImage(logoDataUrl, "PNG", marginX, 5, 15, 15);
    } catch (e) {
      // ignore logo failures
    }
  }

  doc.setTextColor(255, 255, 255);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(15);
  doc.text("PM Painters", logoDataUrl ? marginX + 19 : marginX, 12);
  doc.setFont("helvetica", "normal");
  doc.setFontSize(8.5);
  doc.text(
    "Professional Painting Services | Ahmedabad",
    logoDataUrl ? marginX + 19 : marginX,
    18
  );

  doc.setFont("helvetica", "bold");
  doc.setFontSize(10.5);
  doc.text("CUSTOMER ESTIMATE", pageWidth - marginX, 11, { align: "right" });
  doc.setFont("helvetica", "normal");
  doc.setFontSize(8);
  doc.text("Rate Card 2026", pageWidth - marginX, 17, { align: "right" });

  // Meta strip
  let y = 34;
  doc.setFillColor(247, 248, 250);
  doc.roundedRect(marginX, y, contentWidth, 16, 2, 2, "F");

  doc.setTextColor(...NAVY);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(8.5);
  doc.text("Estimate No.", marginX + 4, y + 6);
  doc.text("Date", marginX + 55, y + 6);
  doc.text("Valid until", marginX + 100, y + 6);
  doc.text("Prepared for", marginX + 145, y + 6);

  doc.setFont("helvetica", "normal");
  doc.setTextColor(...MUTED);
  doc.setFontSize(8.5);
  doc.text(estimateNo, marginX + 4, y + 12);
  doc.text(date, marginX + 55, y + 12);
  doc.text(validTill, marginX + 100, y + 12);
  doc.text(customerName?.trim() || "Valued customer", marginX + 145, y + 12, {
    maxWidth: 40,
  });

  y = 58;
  doc.setTextColor(...NAVY);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(10.5);
  doc.text("Project summary", marginX, y);

  y += 6;
  const summaryRows = [
    ["Space type", spaceType],
    ["Work package", result.packageName],
    ["Pricing mode", result.pricingLabel],
    ["Paintable area", `${result.area.toLocaleString("en-IN")} sq.ft`],
    ["Applied rate", `${formatInr(result.ratePerSqft)} / sq.ft`],
  ];

  if (customerPhone?.trim()) {
    summaryRows.push(["Customer phone", customerPhone.trim()]);
  }

  autoTable(doc, {
    startY: y,
    margin: { left: marginX, right: marginX },
    tableWidth: contentWidth,
    body: summaryRows,
    theme: "plain",
    styles: {
      fontSize: 9,
      cellPadding: { top: 1.6, bottom: 1.6, left: 0, right: 4 },
      textColor: MUTED,
    },
    columnStyles: {
      0: { fontStyle: "bold", textColor: NAVY, cellWidth: 42 },
      1: { cellWidth: contentWidth - 42 },
    },
  });

  y = doc.lastAutoTable.finalY + 6;

  doc.setTextColor(...NAVY);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(10.5);
  doc.text("Cost breakdown", marginX, y);

  const tableBody = [
    [
      result.packageName,
      `${result.area.toLocaleString("en-IN")} sq.ft`,
      formatInr(result.ratePerSqft),
      formatInr(result.subtotal),
    ],
  ];

  if (result.includeGst) {
    tableBody.push(["GST (18%)", "", "", formatInr(result.gst)]);
  }

  autoTable(doc, {
    startY: y + 3,
    margin: { left: marginX, right: marginX },
    head: [["Description", "Area", "Rate", "Amount"]],
    body: tableBody,
    theme: "grid",
    styles: {
      fontSize: 9,
      cellPadding: 2.5,
      lineColor: LINE,
      lineWidth: 0.2,
      textColor: MUTED,
    },
    headStyles: {
      fillColor: NAVY,
      textColor: [255, 255, 255],
      fontStyle: "bold",
      fontSize: 8.5,
    },
    alternateRowStyles: { fillColor: [247, 248, 250] },
    columnStyles: {
      0: { cellWidth: 78, textColor: NAVY },
      1: { halign: "right", cellWidth: 30 },
      2: { halign: "right", cellWidth: 32 },
      3: { halign: "right", cellWidth: 38, fontStyle: "bold", textColor: NAVY },
    },
  });

  y = doc.lastAutoTable.finalY + 5;

  // Total highlight
  doc.setFillColor(...NAVY);
  doc.roundedRect(marginX, y, contentWidth, 18, 2, 2, "F");
  doc.setFillColor(...AMBER);
  doc.rect(marginX, y, 2.2, 18, "F");

  doc.setTextColor(255, 255, 255);
  doc.setFont("helvetica", "normal");
  doc.setFontSize(8.5);
  doc.text(
    result.includeGst ? "Estimated total (incl. GST)" : "Estimated total",
    marginX + 8,
    y + 7
  );
  doc.setFont("helvetica", "bold");
  doc.setFontSize(14);
  doc.text(formatInr(result.grandTotal), marginX + 8, y + 14);

  doc.setFont("helvetica", "normal");
  doc.setFontSize(8.5);
  const perSqft = (result.grandTotal / result.area).toFixed(2);
  doc.text(
    `Approx. ${formatInr(perSqft)} per sq.ft overall`,
    pageWidth - marginX - 4,
    y + 11,
    { align: "right" }
  );

  y += 24;

  // Payment schedule
  doc.setTextColor(...NAVY);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(10.5);
  doc.text("Suggested payment schedule", marginX, y);
  y += 3;

  const advance = Math.round(result.grandTotal * 0.3);
  const mid = Math.round(result.grandTotal * 0.4);
  const finalPay = result.grandTotal - advance - mid;

  autoTable(doc, {
    startY: y,
    margin: { left: marginX, right: marginX },
    head: [["Stage", "Share", "Amount"]],
    body: [
      ["Advance (before start)", "30%", formatInr(advance)],
      ["During work", "40%", formatInr(mid)],
      ["On completion", "30%", formatInr(finalPay)],
    ],
    theme: "striped",
    styles: {
      fontSize: 8.5,
      cellPadding: 2.2,
      textColor: MUTED,
    },
    headStyles: {
      fillColor: [238, 241, 245],
      textColor: NAVY,
      fontStyle: "bold",
    },
    columnStyles: {
      2: { halign: "right", textColor: NAVY, fontStyle: "bold" },
    },
  });

  y = doc.lastAutoTable.finalY + 8;

  const notes = [
    "Rates are indicative midpoints from the 2026 customer rate card for planning and quotation.",
    "Measure actual wall and ceiling paintable area. Do not calculate from carpet area alone.",
    "Final price depends on site condition, surface prep, paint brand/series, coats, colour, height and access.",
    "Crack repair, seepage/waterproofing, scaffolding and furniture shifting are extra unless included in writing.",
    "GST treatment should be confirmed before the final invoice. This estimate is valid for 15 days.",
    "Free site visit and final written quotation on request.",
  ];

  // If notes block won't fit before footer, continue on next page
  const notesHeaderHeight = 8;
  const estimatedNotesHeight = notes.length * 9 + notesHeaderHeight;
  y = ensureSpace(doc, y, Math.min(estimatedNotesHeight, 40), pageWidth, marginX);

  doc.setTextColor(...NAVY);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(10.5);
  doc.text("Important notes", marginX, y);
  y += 6;

  doc.setFont("helvetica", "normal");
  doc.setFontSize(8);
  doc.setTextColor(...MUTED);

  notes.forEach((note, index) => {
    const lines = doc.splitTextToSize(`${index + 1}. ${note}`, contentWidth);
    const blockHeight = lines.length * 3.8 + 1.2;
    y = ensureSpace(doc, y, blockHeight, pageWidth, marginX);

    doc.setFont("helvetica", "normal");
    doc.setFontSize(8);
    doc.setTextColor(...MUTED);
    doc.text(lines, marginX, y);
    y += blockHeight;
  });

  // Footer on the last page only
  drawFooter(doc, pageWidth, marginX);

  // Page numbers
  const pageCount = doc.getNumberOfPages();
  for (let i = 1; i <= pageCount; i += 1) {
    doc.setPage(i);
    doc.setFont("helvetica", "normal");
    doc.setFontSize(7.5);
    doc.setTextColor(...MUTED);
    doc.text(`Page ${i} of ${pageCount}`, pageWidth / 2, pageHeight - 4, {
      align: "center",
    });
  }

  const safeName = (customerName || "customer")
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "")
    .slice(0, 24);

  doc.save(`PM-Painters-Estimate-${estimateNo}-${safeName || "customer"}.pdf`);

  return { estimateNo, validTill };
}
