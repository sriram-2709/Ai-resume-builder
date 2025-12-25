import { useState } from "react";
import "./styles.css";
import ResumeForm from "./components/ResumeForm";
import ResumePreview from "./components/ResumePreview";
import { generateSummary } from "./components/AIGenerator";
import html2pdf from "html2pdf.js";

export default function App() {
  const [data, setData] = useState({
  name: "",
  title: "",
  email: "",
  phone: "",
  linkedin: "",
  whatsapp: "",
  skills: "",
  experience: "",
  projects: "",
  education: "",
  certifications: "",
  summary: "",
});

  const generateAI = () => {
    setData({
      ...data,
      summary: generateSummary(data.title, data.skills),
    });
  };

  const downloadPDF = () => {
  const element = document.getElementById("resume");

  const userName = data.name
    ? data.name.replace(/\s+/g, "_")
    : "Resume";

  const opt = {
    margin: 0.5,
    filename: `${userName}_Resume.pdf`,
    image: { type: "jpeg", quality: 1 },
    html2canvas: {
      scale: 3,      // 🔥 HIGH QUALITY PDF
      useCORS: true,
      logging: false,
    },
    jsPDF: {
      unit: "in",
      format: "a4",
      orientation: "portrait",
    },
  };

  html2pdf().set(opt).from(element).save();
};


  return (
    <div className="container">
      {/* LEFT SIDE */}
      <div className="glass form">
        <h2>AI Resume Builder</h2>
        <ResumeForm data={data} setData={setData} />
        <button className="ai-btn" onClick={generateAI}>
          Generate AI Content
        </button>
      </div>

      {/* RIGHT SIDE */}
      <div className="glass">
        <div id="resume">
          <ResumePreview data={data} />
        </div>

        <button className="download-btn" onClick={downloadPDF}>
          Download PDF
        </button>
      </div>
    </div>
  );
}
