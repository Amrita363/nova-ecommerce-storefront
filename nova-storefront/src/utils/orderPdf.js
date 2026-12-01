
import { jsPDF } from "jspdf";

export function downloadOrderPdf(order) {
  if (!order || !order.orderId) {
    alert("Order information is unavailable.");
    return;
  }

  const pdf = new jsPDF();
  const pageWidth = pdf.internal.pageSize.getWidth();

  // NOVA Header
  pdf.setFillColor(7, 8, 23);
  pdf.rect(0, 0, pageWidth, 42, "F");

  pdf.setTextColor(255, 255, 255);
  pdf.setFontSize(25);
  pdf.setFont("helvetica", "bold");
  pdf.text("NOVA.", 18, 20);

  pdf.setFontSize(10);
  pdf.setFont("helvetica", "normal");
  pdf.text("INVOICE / ORDER RECEIPT", 18, 30);

  // Order details
  pdf.setTextColor(30, 30, 30);
  pdf.setFontSize(11);

  let y = 57;

  pdf.setFont("helvetica", "bold");
  pdf.text("Order Information", 18, y);

  y += 10;
  pdf.setFont("helvetica", "normal");

  pdf.text(`Order ID: ${order.orderId}`, 18, y);
  y += 7;

  pdf.text(
    `Date: ${
      order.placedAt
        ? new Date(order.placedAt).toLocaleString("en-IN")
        : "Not available"
    }`,
    18,
    y
  );

  y += 7;
  pdf.text(`Status: ${order.status || "Demo order confirmed"}`, 18, y);

  // Customer details
  y += 16;
  pdf.setFont("helvetica", "bold");
  pdf.text("Customer Details", 18, y);

  y += 8;
  pdf.setFont("helvetica", "normal");

  const customer = order.customer || {};

  const customerLines = [
    `Name: ${customer.name || "Not provided"}`,
    `Email: ${customer.email || "Not provided"}`,
    `Phone: ${customer.phone || "Not provided"}`,
    `Address: ${customer.address || "Not provided"}`,
    `City: ${customer.city || ""}`,
    `State: ${customer.state || ""}`,
    `Pincode: ${customer.pincode || ""}`
  ];

  customerLines.forEach((line) => {
    const wrapped = pdf.splitTextToSize(line, pageWidth - 36);

    if (y + wrapped.length * 6 > 260) {
      pdf.addPage();
      y = 20;
    }

    pdf.text(wrapped, 18, y);
    y += wrapped.length * 6;
  });

  // Product table
  y += 10;

  if (y > 245) {
    pdf.addPage();
    y = 20;
  }

  pdf.setFont("helvetica", "bold");
  pdf.text("Order Items", 18, y);
  y += 10;

  pdf.setFontSize(9);
  pdf.text("Product", 18, y);
  pdf.text("Variant", 91, y);
  pdf.text("Qty", 137, y);
  pdf.text("Amount", 157, y);

  y += 3;
  pdf.line(18, y, pageWidth - 18, y);
  y += 8;

  pdf.setFont("helvetica", "normal");

  (order.items || []).forEach((item) => {
    if (y > 265) {
      pdf.addPage();
      y = 20;
    }

    const name = pdf.splitTextToSize(
      item.name || "Product",
      65
    );

    pdf.text(name, 18, y);
    pdf.text(String(item.variant || "-"), 91, y);
    pdf.text(String(item.quantity || 0), 137, y);

    const amount =
      Number(item.price || 0) *
      Number(item.quantity || 0);

    pdf.text(
      `INR ${amount.toLocaleString("en-IN")}`,
      157,
      y
    );

    y += Math.max(name.length * 6, 8);
  });

  // Price summary
  y += 12;

  if (y > 250) {
    pdf.addPage();
    y = 20;
  }

  const summary = [
    ["Subtotal", order.subtotal],
    ["GST (18%)", order.gst],
    ["Shipping", order.shipping],
    ["Grand Total", order.total]
  ];

  summary.forEach(([label, value], index) => {
    pdf.setFont(
      "helvetica",
      index === 3 ? "bold" : "normal"
    );

    pdf.text(label, 110, y);

    pdf.text(
      `INR ${Number(value || 0).toLocaleString("en-IN")}`,
      157,
      y
    );

    y += 8;
  });

  // Footer
  const pageCount = pdf.internal.getNumberOfPages();

  for (let page = 1; page <= pageCount; page++) {
    pdf.setPage(page);
    pdf.setFontSize(8);
    pdf.setTextColor(120, 120, 120);

    pdf.text(
      "NOVA Demo Storefront | No real payment or delivery processed.",
      18,
      285
    );
  }

  const safeId = String(order.orderId).replace(
    /[^a-zA-Z0-9-]/g,
    "-"
  );

  pdf.save(`NOVA-Invoice-${safeId}.pdf`);
}
