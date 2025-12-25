export function generateSummary(title, skills) {
  if (!title || !skills) {
    return "Please enter a job role and skills to generate a professional AI summary.";
  }

  const paragraphs = [
    `As a dedicated ${title}, the candidate demonstrates a strong academic and practical foundation in ${skills}.
This role-oriented mindset enables effective understanding of real-world technical challenges.
The candidate consistently applies ${skills} while designing scalable and maintainable solutions.
A structured problem-solving approach reflects readiness for professional ${title} responsibilities.
Continuous learning strengthens expertise in ${skills} relevant to this role.
High standards of code quality and design principles are maintained.
Focus remains on aligning technical outcomes with role-specific expectations.
This ensures steady professional growth as a ${title}.`,

    `In the capacity of a ${title}, the candidate exhibits a disciplined and methodical working style.
Practical exposure to ${skills} enables effective translation of theoretical concepts into implementation.
The candidate leverages ${skills} to address domain-specific challenges efficiently.
Strong attention is given to performance, reliability, and maintainability.
Adaptability to evolving tools strengthens competence in ${skills}.
Consistent practice enhances confidence in role-specific execution.
The candidate aligns with industry expectations for a ${title}.
This reflects technical maturity and professional readiness.`,

    `While functioning as a ${title}, the candidate applies analytical thinking to complex problem scenarios.
Expertise in ${skills} supports structured evaluation of solution strategies.
The candidate selects optimized approaches based on project requirements.
Systematic debugging reflects professional discipline.
The use of ${skills} follows best practices and performance considerations.
Documentation ensures maintainability of ${title}-based projects.
Solutions are scalable and clearly structured.
This strengthens effectiveness within the ${title} role.`,

    `Collaboration is a core strength demonstrated in the ${title} role.
Technical discussions benefit from strong knowledge of ${skills}.
The candidate communicates ideas clearly during ${title}-centric tasks.
Team-based development is enhanced through effective use of ${skills}.
Respect for diverse perspectives improves solution quality.
Leadership qualities emerge during task coordination.
Constructive feedback is applied consistently.
This strengthens both individual and team outcomes.`,

    `As a proactive ${title}, the candidate continuously enhances expertise in ${skills}.
Learning efforts align with evolving industry trends.
The candidate experiments with ${skills} to expand technical depth.
Self-driven improvement ensures relevance in competitive environments.
Adaptability strengthens role-specific capabilities.
Consistent practice refines technical execution.
Growth remains focused and goal-oriented.
This mindset supports long-term success as a ${title}.`,

    `Time management is a key strength demonstrated in the ${title} role.
Tasks involving ${skills} are prioritized based on complexity and deadlines.
The candidate maintains productivity without compromising quality.
Structured planning ensures consistent progress.
Pressure situations are handled with clarity and discipline.
Effective scheduling supports balanced application of ${skills}.
Deadlines are met with reliable outcomes.
This reflects professional responsibility.`,

    `User-centric thinking guides the candidate’s approach as a ${title}.
The application of ${skills} prioritizes usability and clarity.
Design decisions are evaluated from an end-user perspective.
The candidate ensures ${title}-based solutions meet expectations.
Performance and accessibility remain key considerations.
Feedback-driven improvements enhance outcomes.
Solutions are practical and impactful.
User satisfaction remains a core objective.`,

    `Strong communication enhances effectiveness in the ${title} role.
Technical explanations involving ${skills} are delivered clearly.
The candidate documents workflows and decisions thoroughly.
Cross-functional collaboration supports project success.
Clarity bridges technical and non-technical stakeholders.
The use of ${skills} is articulated professionally.
Active listening strengthens outcomes.
This supports organizational alignment.`,

    `Ethical responsibility guides professional conduct as a ${title}.
The use of ${skills} follows coding and quality standards.
Data privacy and security considerations are respected.
Best practices are followed consistently.
Transparency is maintained in implementation decisions.
Accountability reflects professional integrity.
Trust is built through responsible development.
Ethical standards remain a priority.`,

    `With clear career goals as a ${title}, the candidate demonstrates long-term commitment.
Skills such as ${skills} are refined to industry expectations.
The candidate seeks roles that encourage innovation and growth.
Opportunities are evaluated strategically.
The application of ${skills} aligns with organizational goals.
Continuous improvement supports development.
Meaningful contribution remains a focus.
This vision ensures sustained success as a ${title}.`
  ];

  // 🎯 PICK ONLY ONE RANDOM PARAGRAPH
  const randomIndex = Math.floor(Math.random() * paragraphs.length);
  return paragraphs[randomIndex];
}
