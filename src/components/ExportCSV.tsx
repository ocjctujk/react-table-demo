import { useEffect } from "react";
import type { Student } from "../types";

type ExportCSVProps = {
  data: Array<Student>;
  fileName?: string;
};

const ExportCSV: React.FC<ExportCSVProps> = ({ data, fileName }) => {
  useEffect(() => {
    if (data && data.length > 0) {
      console.log(Object.keys(data[0])); // Logs the headers dynamically
    }
  }, [data]);

  const downloadCSV = () => {
    if (!data || data.length === 0) {
      alert("No data to export");
      return;
    }

    // Extract headers dynamically from the keys of the first item
    const headers = Object.keys(data[0]) as (keyof Student)[];

    // Build CSV rows: headers + rows of data
    const csvRows = [
      headers, // header row
      ...data.map((item) =>
        headers.map((header) => {
          // Escape quotes in values, and wrap values in quotes if they contain commas
          const escaped = ("" + item[header]).replace(/"/g, '""');
          return escaped.includes(",") ? `"${escaped}"` : escaped;
        })
      ),
    ];

    // Join rows and columns to create CSV string
    const csvString = csvRows.map((row) => row.join(",")).join("\n");

    // Create Blob and trigger download
    const blob = new Blob([csvString], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = fileName || "download.csv";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  return <button onClick={downloadCSV}>Export CSV</button>;
};

export default ExportCSV;
