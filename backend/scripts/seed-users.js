// Seed fake alumni accounts for local development.
// Usage: node scripts/seed-users.js [count]   (default 40)
// Uses MONGO_URI from the environment / .env. Safe to re-run: existing emails are skipped.
import "dotenv/config";
import mongoose from "mongoose";
import User from "../app/models/userModel.js";
import { hashPassword } from "../app/services/authServices.js";

const COUNT = Number(process.argv[2]) || 40;
const PASSWORD = "password123";

const firstNames = ["Arif", "Nusrat", "Tanvir", "Farhana", "Rakib", "Sadia", "Imran", "Tasnim", "Mahmud", "Ayesha", "Shakib", "Jannat", "Rafi", "Lamia", "Sabbir", "Mim", "Fahim", "Nabila", "Hasan", "Sumaiya"];
const lastNames = ["Rahman", "Hossain", "Islam", "Ahmed", "Chowdhury", "Karim", "Sarkar", "Uddin", "Akter", "Haque"];
const companies = ["Brain Station 23", "Enosis Solutions", "SELISE", "Kaz Software", "Therap BD", "Pathao", "bKash", "Optimizely", "Google", "Shopify", "Grameenphone", "Samsung R&D"];
const titles = ["Software Engineer", "Senior Software Engineer", "Frontend Developer", "Backend Developer", "Full Stack Developer", "Data Scientist", "ML Engineer", "DevOps Engineer", "QA Engineer", "Product Manager"];
const skillPool = ["JavaScript", "TypeScript", "React", "Node.js", "Python", "Go", "Docker", "Kubernetes", "PostgreSQL", "MongoDB", "AWS", "Machine Learning", "Flutter", "Java", "C++"];
const interests = ["Distributed Systems", "AI/ML", "Open Source", "Cloud Computing", "Startups", "Cybersecurity", "Game Development", "Research"];
const sessions = ["2014-15", "2015-16", "2016-17", "2017-18", "2018-19", "2019-20", "2020-21"];

const pick = (arr, i) => arr[i % arr.length];
const pickMany = (arr, n, seed) =>
  Array.from({ length: n }, (_, k) => arr[(seed * 7 + k * 3) % arr.length]).filter(
    (v, idx, a) => a.indexOf(v) === idx
  );

const buildUser = (i, hashed) => {
  const first = pick(firstNames, i);
  const last = pick(lastNames, i * 3 + 1);
  const name = `${first} ${last}`;
  const slug = `${first}.${last}${i + 1}`.toLowerCase();
  const session = pick(sessions, i);
  const startYear = Number(session.slice(0, 4));
  const title = pick(titles, i * 5 + 2);
  const company = pick(companies, i * 7 + 3);
  const prevCompany = pick(companies, i * 7 + 8);

  return {
    name,
    email: `${slug}@example.com`,
    password: hashed,
    session,
    image: `https://i.pravatar.cc/300?img=${(i % 70) + 1}`,
    bio: `${title} at ${company}. ICT graduate (session ${session}) who enjoys ${pick(interests, i).toLowerCase()}.`,
    education: [
      {
        degree: "B.Sc. in Computer Science and Engineering",
        institute: "Mawlana Bhashani Science and Technology University",
        startDate: `${startYear}`,
        endDate: `${startYear + 4}`,
      },
    ],
    contacts: {
      github: `https://github.com/${slug.replace(".", "")}`,
      linkedin: `https://linkedin.com/in/${slug.replace(".", "-")}`,
      facebook: "",
      portfolio: i % 3 === 0 ? `https://${slug.replace(".", "")}.dev` : "",
    },
    currentPost: [
      { title, company, startDate: `${startYear + 5}`, endDate: "Present", description: `Working as ${title} at ${company}.` },
    ],
    jobExperience: [
      { title: "Junior Software Engineer", company: prevCompany, startDate: `${startYear + 4}`, endDate: `${startYear + 5}`, description: "Built and maintained internal tools." },
    ],
    skills: pickMany(skillPool, 4, i).map((s, k) => ({ title: s, image: "", level: 60 + ((i + k * 13) % 40) })),
    futureInterests: pickMany(interests, 2, i),
    availableForWork: i % 4 === 0,
    projects: [
      { projectName: `${first}'s ${pick(["Portfolio", "Chat App", "Task Manager", "ML Pipeline", "E-commerce API"], i)}`, projectDescription: "A side project.", projectLink: "" },
    ],
  };
};

const run = async () => {
  await mongoose.connect(process.env.MONGO_URI);
  const hashed = await hashPassword(PASSWORD);

  let created = 0;
  let skipped = 0;
  for (let i = 0; i < COUNT; i++) {
    const user = buildUser(i, hashed);
    if (await User.exists({ email: user.email })) {
      skipped++;
      continue;
    }
    await User.create(user);
    created++;
  }

  const total = await User.countDocuments();
  console.log(`Created ${created}, skipped ${skipped} existing. Total users in DB: ${total}`);
  console.log(`Login with any seeded email, password: ${PASSWORD}`);
  await mongoose.disconnect();
};

run().catch(async (err) => {
  console.error(err);
  await mongoose.disconnect();
  process.exit(1);
});
