
import jsPDF from "jspdf";
import { TripResponse } from "@/types/trip";

const PAGE_HEIGHT = 285;
const LEFT = 18;
const RIGHT = 190;

function checkPage(doc: jsPDF, y: number) {
  if (y > PAGE_HEIGHT) {
    doc.addPage();
    return 20;
  }
  return y;
}

function title(doc: jsPDF, text: string, y: number) {
  y = checkPage(doc, y);
  doc.setDrawColor(41, 98, 255);
  doc.setLineWidth(0.5);
  doc.line(LEFT, y, RIGHT, y);
  y += 8;
  doc.setTextColor(41, 98, 255);
  doc.setFontSize(16);
  doc.text(text, LEFT, y);
  doc.setTextColor(0);
  return y + 8;
}

function paragraph(doc: jsPDF, label: string, value: string, y: number) {
  y = checkPage(doc, y);
  doc.setFontSize(11);
  const lines = doc.splitTextToSize(`${label}: ${value}`, 170);
  doc.text(lines, LEFT, y);
  return y + lines.length * 6 + 2;
}

function bulletSection(doc: jsPDF, heading: string, items: string[], y: number) {
  y = checkPage(doc, y);
  doc.setFontSize(13);
  doc.text(heading, LEFT, y);
  y += 7;

  doc.setFontSize(11);

  items.forEach(item => {
    y = checkPage(doc, y);
    const lines = doc.splitTextToSize("• " + item, 165);
    doc.text(lines, LEFT + 5, y);
    y += lines.length * 6;
  });

  return y + 4;
}

export function downloadTripPDF(trip: TripResponse) {
  const doc = new jsPDF();

  doc.setFillColor(33, 150, 243);
  doc.rect(0, 0, 210, 38, "F");

  doc.setTextColor(255);
  doc.setFontSize(24);
  doc.text("JourneyGenie AI", 105, 18, { align: "center" });

  doc.setFontSize(12);
  doc.text("Your Personalized AI Travel Guide", 105, 28, {
    align: "center",
  });

  doc.setTextColor(0);

  let y = 50;

  doc.roundedRect(LEFT, y, 174, 42, 3, 3);

  doc.setFontSize(12);

  doc.text(` Destination: ${trip.summary.destination}`, 24, y + 10);
  doc.text(` Duration: ${trip.summary.duration}`, 24, y + 20);

  doc.text(` Budget: ${trip.summary.budget}`, 105, y + 10);
  doc.text(` Best Season: ${trip.summary.bestSeason}`, 105, y + 20);

  doc.text(` Estimated Cost: ${trip.summary.estimatedCost}`, 24, y + 32);

  y += 55;

  y = title(doc, " Itinerary", y);

  trip.itinerary.forEach(day => {
    y = title(doc, `Day ${day.day}`, y);

    y = paragraph(doc, " Morning", day.morning, y);
    y = paragraph(doc, " Afternoon", day.afternoon, y);
    y = paragraph(doc, " Evening", day.evening, y);
    y = paragraph(doc, " Restaurant", day.restaurant, y);
    y = paragraph(doc, " Rainy Backup", day.rainyBackup, y);

    if (day.googleMaps) {
      y = paragraph(doc, " Google Maps", day.googleMaps, y);
    }

    y += 6;
  });

  doc.addPage();
  y = 20;

  y = title(doc, " Local Culture Guide", y);

  y = bulletSection(doc, " Etiquette", trip.cultureGuide.etiquette, y);

  y = paragraph(doc, " Tipping", trip.cultureGuide.tipping, y);
  y = paragraph(doc, " Emergency", trip.cultureGuide.emergency, y);
  y = paragraph(doc, " Transport", trip.cultureGuide.transport, y);

  y = bulletSection(doc, " Useful Phrases", trip.cultureGuide.phrases, y);

  y = title(doc, " Packing Checklist", y);

  y = bulletSection(doc, " Clothing", trip.packingChecklist.clothing, y);
  y = bulletSection(doc, " Electronics", trip.packingChecklist.electronics, y);
  y = bulletSection(doc, " Medicines", trip.packingChecklist.medicines, y);
  y = bulletSection(doc, " Documents", trip.packingChecklist.documents, y);
  y = bulletSection(doc, " Money", trip.packingChecklist.money, y);
  y = bulletSection(doc, " Optional", trip.packingChecklist.optional, y);

  const pages = doc.getNumberOfPages();

  for (let i = 1; i <= pages; i++) {
    doc.setPage(i);

    doc.setFontSize(10);
    doc.setTextColor(120);

    doc.text(
      `Generated: ${new Date().toLocaleDateString()}`,
      LEFT,
      290
    );

    doc.text(
      `Page ${i} of ${pages}`,
      190,
      290,
      { align: "right" }
    );
  }

  doc.save("JourneyGenie-Itinerary.pdf");
}
