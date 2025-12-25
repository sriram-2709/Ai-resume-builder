import html2pdf from "html2pdf.js";

export default function ExportPDF() {
  const download = () => {
    const element = document.getElementById("resume");
    html2pdf().from(element).save("Resume.pdf");
  };

  return <button onClick={download}>Download PDF</button>;
}
