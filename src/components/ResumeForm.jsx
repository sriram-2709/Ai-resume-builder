export default function ResumeForm({ data, setData }) {
  return (
    <>
      <input
        type="text"
        placeholder="Full Name"
        value={data.name}
        onChange={(e) => setData({ ...data, name: e.target.value })}
      />

      <input
        type="text"
        placeholder="Job Title (e.g., Full Stack Developer)"
        value={data.title}
        onChange={(e) => setData({ ...data, title: e.target.value })}
      />

      <input
        type="email"
        placeholder="Email"
        value={data.email}
        onChange={(e) => setData({ ...data, email: e.target.value })}
      />

      <input
        type="text"
        placeholder="Phone Number"
        value={data.phone}
        onChange={(e) => setData({ ...data, phone: e.target.value })}
      />



      <input
        type="text"
        placeholder="LinkedIn Profile URL"
        value={data.linkedin}
        onChange={(e) => setData({ ...data, linkedin: e.target.value })}
      />


      <textarea
        placeholder="Technical Skills (comma separated)"
        value={data.skills}
        onChange={(e) => setData({ ...data, skills: e.target.value })}
        rows="3"
      />

      <textarea
        placeholder="Work Experience / Internship"
        value={data.experience}
        onChange={(e) => setData({ ...data, experience: e.target.value })}
        rows="4"
      />

      <textarea
        placeholder="Projects (title + description)"
        value={data.projects}
        onChange={(e) => setData({ ...data, projects: e.target.value })}
        rows="4"
      />

      <textarea
        placeholder="Education Details"
        value={data.education}
        onChange={(e) => setData({ ...data, education: e.target.value })}
        rows="3"
      />

      <textarea
        placeholder="Certifications / Achievements (optional)"
        value={data.certifications}
        onChange={(e) => setData({ ...data, certifications: e.target.value })}
        rows="3"
      />
    </>
  );
}
