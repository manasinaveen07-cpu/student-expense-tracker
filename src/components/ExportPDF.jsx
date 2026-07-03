import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";

function ExportPDF({ transactions }) {
  const downloadPDF = () => {
    const doc = new jsPDF();

    doc.setFontSize(20);
    doc.text("Expense Tracker Report", 14, 20);

    const rows = transactions.map((item) => [
      item.date,
      item.type,
      item.category,
      item.description,
      item.amount,
    ]);

    autoTable(doc, {
      head: [
        [
          "Date",
          "Type",
          "Category",
          "Description",
          "Amount",
        ],
      ],
      body: rows,
      startY: 30,
    });

    doc.save("Expense_Report.pdf");
  };

  return (
    <button
      className="export-btn"
      onClick={downloadPDF}
    >
      📄 Download PDF
    </button>
  );
}

export default ExportPDF;