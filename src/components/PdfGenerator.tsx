// PdfGenerator.tsx
import React from "react";
import { jsPDF } from "jspdf";
import autoTable from "jspdf-autotable"; // For easy table creation

interface Student {
  age: number;
  name: string;
  id: string;
  email: string;
  grade: string;
}

interface Props {
  data: Student[];
}

const PdfGenerator: React.FC<Props> = ({ data }) => {
  const generatePDF = () => {
    const doc = new jsPDF();

    doc.setFontSize(16);
    doc.text("Student Table", 14, 20);

    // Table Headers
    const headers = [["Name", "Age", "Grade", "Email"]];

    // Table Rows
    const rows = data.map((student) => [
      student.name,
      student.age.toString(),
      student.grade,
      student.email,
    ]);

    autoTable(doc, {
      startY: 30,
      head: headers,
      body: rows,
      styles: {
        fontSize: 10,
      },
    });

    doc.save("students-page.pdf");
  };

  return (
    <button
      onClick={generatePDF}
      className="mt-4 px-4 py-2 bg-green-600 rounded hover:bg-green-700"
    >
      Download Current Page as PDF
    </button>
  );
};

export default PdfGenerator;
