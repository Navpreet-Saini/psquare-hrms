import { jsPDF } from "jspdf";
export function downloadTicketPDF(ticketData) {
  const doc = new jsPDF();
  doc.text(`Flight Ticket`, 10, 20);
  doc.text(`Booking ID: ${ticketData.bookingId}`, 10, 30);
  doc.text(`From: ${ticketData.from}`, 10, 40);
  doc.text(`To: ${ticketData.to}`, 10, 50);
  doc.text(`Date: ${ticketData.date}`, 10, 60);
  doc.text(`Time: ${ticketData.time}`, 10, 70);
  doc.text(`Seats: ${ticketData.seats}`, 10, 80);
  doc.text(`Total Fare: ${ticketData.fare}`, 10, 90);
  doc.save("ticket.pdf");
}
