export default function ResumePreview({ data }) {
  return (
    <>
      {/* HEADER SECTION */}
      <div className="resume-header">
        {/* LEFT */}
        <div className="header-left">
          <h1>{data.name || "Your Name"}</h1>
          <h3>{data.title || "Job Title"}</h3>
        </div>

        {/* RIGHT */}
        <div className="header-right">
          <p>📧 {data.email || "email@example.com"}</p>
          <p>📞 {data.phone || "Phone"}</p>
          <p>🔗 {data.linkedin || "LinkedIn URL"}</p>
        </div>
      </div>

      {/* SUMMARY */}
      <h4>Executive Summary</h4>
      <p style={{ whiteSpace: "pre-line" }}>
        {data.summary || "Click 'Generate AI Content' to create summary."}
      </p>

      {/* SKILLS */}
      <h4>Technical Skills</h4>
      <p>{data.skills || "Your skills will appear here."}</p>

      {/* EXPERIENCE */}
      <h4>Work Experience</h4>
      <p style={{ whiteSpace: "pre-line" }}>
        {data.experience || "Your experience details appear here."}
      </p>

      {/* PROJECTS */}
      <h4>Projects</h4>
      <p style={{ whiteSpace: "pre-line" }}>
        {data.projects || "Your project details appear here."}
      </p>

      {/* EDUCATION */}
      <h4>Education</h4>
      <p style={{ whiteSpace: "pre-line" }}>
        {data.education || "Your education details appear here."}
      </p>

      {/* CERTIFICATIONS */}
      <h4>Certifications & Achievements</h4>
      <p style={{ whiteSpace: "pre-line" }}>
        {data.certifications || "Optional section."}
      </p>
    </>
  );
}
