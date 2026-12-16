// About the department, from https://ict.mbstu.ac.bd (the chairman's welcome and the contact page)
export const DEPARTMENT = {
  name: "Department of Information and Communication Technology",
  university: "Mawlana Bhashani Science and Technology University",
  intro:
    "ICT has been part of MBSTU since the university opened. Its graduates work in software development, telecommunications, and government and private organisations at home and abroad, and its teachers are known across the country for their research.",
  website: "https://ict.mbstu.ac.bd",
  address: "Santosh, Tangail-1902",
  phone: "+880-921-55399",
  email: "info.ict@mbstu.ac.bd",
  hours: "Sat – Wed, 9 AM – 5 PM",
  chairmanMessageUrl: "https://ict.mbstu.ac.bd/chairman-message",
  // Sentences from the chairman's welcome on the department website
  chairmanMessage: [
    "Welcome to the Department of Information and Communication Technology (ICT) which is one of the leading and prestigious departments of Mawlana Bhashani Science and Technology University (MBSTU).",
    "Faculties are contributing in innovative research magnificently, and the department is getting recognition in the country for research contribution. The department provides a congenial environment for the growth of the students and helps them to achieve their goal.",
  ],
  // From https://ict.mbstu.ac.bd/vision-mission-and-aim
  vision:
    "To establish itself as a center of excellence with all of its people (faculty members, students and staff) to facilitate innovation through research and academic programs, and thus be internationally recognized for the sustainable transformation of society.",
  goals: [
    { title: "Complex challenges", text: "Equip students to face the complex challenges of the 21st century and beyond." },
    { title: "Human resource", text: "Guide students to develop themselves with ethical and moral values." },
    { title: "Lifelong learners", text: "Prepare students as lifelong learners." },
    { title: "Leadership", text: "Build leadership skills in our students." },
  ],
  mission:
    "To educate students and prepare them for competitive careers in industry and academia, with top-notch learning tools and a technology-oriented environment.",
  aims: [
    "Produce graduates who serve society with their knowledge and skills.",
    "Conduct innovative research and contribute to the body of knowledge in the field.",
    "Sustain a working network among government and non-government agencies and communities.",
  ],
};

// Ranks in the order the department lists them
export const RANKS = [
  { key: "professor", heading: "Professors", match: /^professor\b/i },
  { key: "associate", heading: "Associate professors", match: /associate professor/i },
  { key: "assistant", heading: "Assistant professors", match: /assistant professor/i },
  { key: "lecturer", heading: "Lecturers", match: /lecturer/i },
];

export const rankOf = (position = "") =>
  (RANKS.find((r) => r.key !== "professor" && r.match.test(position)) ?? (/professor/i.test(position) ? RANKS[0] : null))?.key ?? "other";

export const isChair = (position = "") => /chairman|head of/i.test(position);

// "Dr. Md. Ahsan Habib" -> "AH"
export const initialsOf = (name = "") =>
  name
    .replace(/^(Dr|Mr|Mrs|Ms|Prof)\.?\s+/gi, "")
    .split(/\s+/)
    .filter((w) => w && !/^(Md|Mst|Mohammad|Muhammad)\.?$/i.test(w))
    .slice(0, 2)
    .map((w) => w[0].toUpperCase())
    .join("");
