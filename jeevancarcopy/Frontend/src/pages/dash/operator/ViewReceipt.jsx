import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";
import toast from "react-hot-toast";
import jsPDF from "jspdf";
import "jspdf-autotable";
import ReceiptTemplate from "../../../components/ReceiptTemplate";

const ViewReceipt = () => {
  const { id } = useParams();
  const [receipt, setReceipt] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    fetchReceipt();
  }, [id]);

  const fetchReceipt = async () => {
    try {
      const token = localStorage.getItem("token");
      const { data } = await axios.get(
        `http://localhost:4000/api/receipt/${id}`,
        {
          headers: { Authorization: token },
        }
      );
      setReceipt(data.receipt);
    } catch (error) {
      toast.error(error.response?.data?.message || "Failed to fetch receipt");
    } finally {
      setIsLoading(false);
    }
  };

  const handlePrint = () => {
    window.print();
  };

  const handleDownloadPDF = () => {
    if (!receipt) return;

    const doc = new jsPDF();
    const pageWidth = doc.internal.pageSize.getWidth();
    const pageHeight = doc.internal.pageSize.getHeight();

    // Header
    doc.setFillColor(81, 86, 190); // Violet color
    doc.rect(0, 0, pageWidth, 40, "F");

    doc.setTextColor(255, 255, 255);
    doc.setFontSize(24);
    doc.setFont("helvetica", "bold");
    doc.text("JeevanCare", pageWidth / 2, 20, { align: "center" });

    doc.setFontSize(12);
    doc.setFont("helvetica", "normal");
    doc.text("Medical Receipt", pageWidth / 2, 30, { align: "center" });

    // Reset text color
    doc.setTextColor(0, 0, 0);

    // Receipt Info
    doc.setFontSize(10);
    doc.setFont("helvetica", "bold");
    doc.text("Receipt Number:", 20, 55);
    doc.setFont("helvetica", "normal");
    doc.text(receipt.receiptNumber, 70, 55);

    doc.setFont("helvetica", "bold");
    doc.text("Date:", pageWidth - 70, 55);
    doc.setFont("helvetica", "normal");
    doc.text(
      new Date(receipt.receiptDate).toLocaleDateString("en-IN", {
        year: "numeric",
        month: "long",
        day: "numeric",
      }),
      pageWidth - 50,
      55,
      { align: "right" }
    );

    // Patient Details Box
    doc.setFillColor(245, 245, 245);
    doc.rect(20, 65, pageWidth - 40, 25, "F");
    doc.setDrawColor(200, 200, 200);
    doc.rect(20, 65, pageWidth - 40, 25);

    doc.setFontSize(11);
    doc.setFont("helvetica", "bold");
    doc.text("Patient Details", 25, 73);

    doc.setFontSize(10);
    doc.setFont("helvetica", "normal");
    doc.text(`Name: ${receipt.patientName}`, 25, 80);
    doc.text(`Phone: ${receipt.patientPhone}`, 25, 86);

    // Doctor Details (if available)
    let yPos = 100;
    if (receipt.doctorId) {
      doc.setFillColor(245, 245, 245);
      doc.rect(20, yPos, pageWidth - 40, 25, "F");
      doc.setDrawColor(200, 200, 200);
      doc.rect(20, yPos, pageWidth - 40, 25);

      doc.setFontSize(11);
      doc.setFont("helvetica", "bold");
      doc.text("Doctor Details", 25, yPos + 8);

      doc.setFontSize(10);
      doc.setFont("helvetica", "normal");
      doc.text(`Name: ${receipt.doctorId.name}`, 25, yPos + 15);
      doc.text(
        `Specialty: ${receipt.doctorId.specialty?.join(", ") || "General"}`,
        25,
        yPos + 21
      );
      yPos += 35;
    }

    // Bill Details Table
    doc.setFontSize(12);
    doc.setFont("helvetica", "bold");
    doc.text("Bill Details", 20, yPos);
    yPos += 5;

    const billData = [
      ["Appointment Charge", `₹${receipt.appointmentCharge.toFixed(2)}`],
      [`Tax (${receipt.taxRate}%)`, `₹${receipt.taxAmount.toFixed(2)}`],
    ];

    doc.autoTable({
      startY: yPos,
      head: [["Description", "Amount"]],
      body: billData,
      theme: "plain",
      styles: { fontSize: 10 },
      headStyles: {
        fillColor: [240, 240, 240],
        textColor: [0, 0, 0],
        fontStyle: "bold",
      },
      columnStyles: {
        0: { cellWidth: pageWidth - 80 },
        1: { cellWidth: 40, halign: "right" },
      },
      margin: { left: 20, right: 20 },
    });

    yPos = doc.lastAutoTable.finalY + 5;

    // Total Amount
    doc.setFillColor(81, 86, 190);
    doc.rect(20, yPos, pageWidth - 40, 10, "F");
    doc.setTextColor(255, 255, 255);
    doc.setFontSize(12);
    doc.setFont("helvetica", "bold");
    doc.text("Total Amount", 25, yPos + 7);
    doc.text(`₹${receipt.totalAmount.toFixed(2)}`, pageWidth - 25, yPos + 7, {
      align: "right",
    });

    yPos += 15;
    doc.setTextColor(0, 0, 0);

    // Payment Details
    doc.setFillColor(220, 252, 231);
    doc.rect(20, yPos, pageWidth - 40, 10, "F");
    doc.setDrawColor(134, 239, 172);
    doc.rect(20, yPos, pageWidth - 40, 10);
    doc.setTextColor(22, 101, 52);
    doc.setFont("helvetica", "bold");
    doc.text("Amount Paid (Cash)", 25, yPos + 7);
    doc.text(`₹${receipt.amountPaid.toFixed(2)}`, pageWidth - 25, yPos + 7, {
      align: "right",
    });

    yPos += 15;
    doc.setTextColor(0, 0, 0);

    // Change (if any)
    if (receipt.amountPaid > receipt.totalAmount) {
      doc.setFillColor(219, 234, 254);
      doc.rect(20, yPos, pageWidth - 40, 10, "F");
      doc.setDrawColor(147, 197, 253);
      doc.rect(20, yPos, pageWidth - 40, 10);
      doc.setTextColor(30, 64, 175);
      doc.setFont("helvetica", "normal");
      doc.text("Change", 25, yPos + 7);
      doc.text(
        `₹${(receipt.amountPaid - receipt.totalAmount).toFixed(2)}`,
        pageWidth - 25,
        yPos + 7,
        { align: "right" }
      );
      yPos += 15;
    }

    doc.setTextColor(0, 0, 0);

    // Payment Status
    yPos += 5;
    doc.setFillColor(220, 252, 231);
    doc.rect(20, yPos, pageWidth - 40, 12, "F");
    doc.setDrawColor(134, 239, 172);
    doc.rect(20, yPos, pageWidth - 40, 12);
    doc.setFontSize(11);
    doc.setFont("helvetica", "bold");
    doc.text("Payment Status:", 25, yPos + 8);
    doc.setTextColor(22, 101, 52);
    doc.text(receipt.paymentStatus.toUpperCase(), pageWidth - 25, yPos + 8, {
      align: "right",
    });

    yPos += 20;
    doc.setTextColor(0, 0, 0);

    // Issued By
    doc.setFillColor(245, 245, 245);
    doc.rect(20, yPos, pageWidth - 40, 20, "F");
    doc.setDrawColor(200, 200, 200);
    doc.rect(20, yPos, pageWidth - 40, 20);
    doc.setFontSize(10);
    doc.setFont("helvetica", "bold");
    doc.text("Issued By:", 25, yPos + 8);
    doc.setFont("helvetica", "normal");
    doc.text(receipt.managerId.name, 25, yPos + 14);
    doc.setFontSize(9);
    doc.setTextColor(100, 100, 100);
    doc.text(receipt.managerId.email, 25, yPos + 18);

    // Footer
    doc.setTextColor(100, 100, 100);
    doc.setFontSize(9);
    doc.setFont("helvetica", "italic");
    const footerY = pageHeight - 20;
    doc.text("Thank you for choosing JeevanCare", pageWidth / 2, footerY, {
      align: "center",
    });
    doc.text(
      "This is a computer-generated receipt",
      pageWidth / 2,
      footerY + 5,
      { align: "center" }
    );

    // Save PDF
    doc.save(`Receipt_${receipt.receiptNumber}.pdf`);
    toast.success("Receipt downloaded successfully!");
  };

  if (isLoading) {
    return (
      <div className="flex justify-center items-center h-screen">
        <div className="w-12 h-12 rounded-full animate-spin border-y-8 border-solid border-green-500 border-t-transparent shadow-md"></div>
      </div>
    );
  }

  if (!receipt) {
    return (
      <div className="mx-4 sm:mx-8 my-4">
        <p className="text-red-500">Receipt not found</p>
      </div>
    );
  }

  return (
    <div className="mx-4 sm:mx-8 my-4">
      <div className="max-w-3xl mx-auto">
        <div className="flex justify-between items-center mb-4 print:hidden">
          <h1 className="font-IBM font-semibold text-lg text-sidebar-font">
            Receipt Details
          </h1>
          <div className="flex gap-2">
            <button
              onClick={handleDownloadPDF}
              className="px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700"
            >
              Download PDF
            </button>
            <button
              onClick={handlePrint}
              className="px-4 py-2 bg-violet text-white rounded hover:bg-violet/90"
            >
              Print Receipt
            </button>
          </div>
        </div>

        <ReceiptTemplate receipt={receipt} />
      </div>
    </div>
  );
};

export default ViewReceipt;
