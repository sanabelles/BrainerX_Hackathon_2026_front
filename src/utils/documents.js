import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';
import * as XLSX from 'xlsx';

const DOC_LABELS = { bc: 'Bon de commande', bl: 'Bon de livraison', facture: 'Facture' };

// ---------------- PDF (single order document: BC / BL / Facture) ----------------
export function downloadOrderPDF(order, type, items) {
  const doc = new jsPDF();
  doc.setFontSize(16);
  doc.setTextColor(90, 45, 128); // brand purple
  doc.text('Dunia Parapharm & Cosmétiques', 14, 18);
  doc.setFontSize(10);
  doc.setTextColor(108, 97, 128);
  doc.text('Constantine, Algérie — contact@dunia-parapharm.dz', 14, 24);

  doc.setFontSize(13);
  doc.setTextColor(0, 150, 169); // brand teal
  doc.text(`${DOC_LABELS[type] || 'Document'} — #${order.id}`, 14, 36);

  doc.setFontSize(10);
  doc.setTextColor(36, 25, 52);
  doc.text(`Date : ${order.date}`, 14, 44);
  doc.text(`Client : ${order.customer || `${order.address?.firstName || ''} ${order.address?.lastName || ''}`.trim()}`, 14, 50);
  if (order.address?.wilaya) doc.text(`Wilaya : ${order.address.wilaya}`, 14, 56);

  const rows = (items || []).map(l => [
    l.product.nameFr, String(l.qty), `${l.product.price.toLocaleString('fr-FR')} DA`, `${(l.product.price * l.qty).toLocaleString('fr-FR')} DA`,
  ]);

  autoTable(doc, {
    startY: 64,
    head: [['Produit', 'Qté', 'Prix unitaire', 'Total']],
    body: rows.length > 0 ? rows : [['Détail non disponible pour cette commande', '', '', '']],
    headStyles: { fillColor: [90, 45, 128] },
    styles: { fontSize: 9 },
  });

  const finalY = doc.lastAutoTable.finalY || 80;
  doc.setFontSize(11);
  doc.setTextColor(90, 45, 128);
  doc.text(`Total : ${order.total.toLocaleString('fr-FR')} DA`, 14, finalY + 10);
  doc.setFontSize(9);
  doc.setTextColor(108, 97, 128);
  doc.text('Paiement à la livraison (COD)', 14, finalY + 16);

  doc.save(`${type}-${order.id}.pdf`);
}

// ---------------- CSV export (orders list) ----------------
export function downloadOrdersCSV(orders, filename = 'commandes.csv') {
  const headers = ['Commande', 'Client', 'Date', 'Statut', 'Paiement', 'Total (DA)'];
  const rows = orders.map(o => [o.id, o.customer, o.date, o.status, o.payment, o.total]);
  const csv = [headers, ...rows]
    .map(row => row.map(cell => `"${String(cell ?? '').replace(/"/g, '""')}"`).join(','))
    .join('\r\n');
  const blob = new Blob(['\uFEFF' + csv], { type: 'text/csv;charset=utf-8;' });
  triggerDownload(blob, filename);
}

// ---------------- Excel export (orders list) ----------------
export function downloadOrdersExcel(orders, filename = 'commandes.xlsx') {
  const rows = orders.map(o => ({
    Commande: o.id, Client: o.customer, Date: o.date, Statut: o.status, Paiement: o.payment, 'Total (DA)': o.total,
  }));
  const worksheet = XLSX.utils.json_to_sheet(rows);
  const workbook = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(workbook, worksheet, 'Commandes');
  XLSX.writeFile(workbook, filename);
}

function triggerDownload(blob, filename) {
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}
