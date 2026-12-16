// Seed open job posts for local development.
// Usage: node scripts/seed-jobs.js
// Uses MONGO_URI from the environment / .env. Run seed-users.js first: each post is
// shared by a seeded alum who works at that company. Safe to re-run: a post with the
// same position at the same company is skipped.
import "dotenv/config";
import mongoose from "mongoose";
import Recruitment from "../app/models/recruitmentModel.js";
import User from "../app/models/userModel.js";

// `postedDaysAgo` and `closesInDays` are counted from today, so posts stay open whenever this runs
const jobs = [
  {
    author: "ayesha.akter10@example.com",
    position: "Junior Backend Engineer (Go)",
    company: "bKash",
    location: "Dhaka (Gulshan), on-site",
    salary: "BDT 60,000 – 80,000 / month",
    type: "Full-time",
    isUrgent: true,
    postedDaysAgo: 2,
    closesInDays: 9,
    applyLink: "https://www.bkash.com/en/career",
    description:
      "Join the payments platform team that handles merchant settlements. You'll build and maintain Go services, write tests that run against real Postgres, and take part in on-call once you're comfortable.",
    requirements: [
      "BSc in ICT, CSE or similar, 0–2 years of experience",
      "Comfortable with one backend language; Go is a plus",
      "Understands SQL joins and indexes",
      "Has used Git in a team",
    ],
    perks: ["Lunch provided", "Hybrid after probation"],
    benefits: ["Festival bonus ×2", "Health insurance", "Provident fund"],
    applicationProcess:
      "Apply on the careers page and mention you're from MBSTU ICT. There's a take-home task, then two technical interviews and one with HR. I'm happy to answer questions before you apply.",
  },
  {
    author: "nusrat.chowdhury2@example.com",
    position: "DevOps Engineer",
    company: "Grameenphone",
    location: "Dhaka (Bashundhara), hybrid",
    salary: "BDT 1,20,000 – 1,60,000 / month",
    type: "Full-time",
    postedDaysAgo: 5,
    closesInDays: 20,
    applyLink: "https://www.grameenphone.com/about/career",
    description:
      "Our platform team runs the Kubernetes clusters behind the MyGP app. We're looking for someone to own CI/CD pipelines, improve observability and help teams ship safely.",
    requirements: [
      "3+ years running production workloads on Kubernetes",
      "Terraform or another infrastructure-as-code tool",
      "Prometheus and Grafana, or similar monitoring",
      "Can explain an outage calmly in a postmortem",
    ],
    perks: ["Two days a week from home", "Certification budget"],
    benefits: ["Health insurance for family", "Gratuity", "Yearly bonus"],
    applicationProcess:
      "Apply through the careers site. Send me a message with your CV first and I'll refer you internally; referrals are read sooner.",
  },
  {
    author: "tanvir.uddin3@example.com",
    position: "Frontend Engineering Intern",
    company: "Pathao",
    location: "Dhaka (Gulshan 1)",
    salary: "BDT 20,000 / month",
    type: "Internship",
    postedDaysAgo: 1,
    closesInDays: 14,
    applyLink: "https://career.pathao.com",
    description:
      "Three months on the rider app's web dashboard, working in React with a mentor. Final-year students are welcome if they can work at least four days a week.",
    requirements: [
      "Final-year student or recent graduate",
      "Has built something in React and can show it",
      "Basic understanding of HTTP and REST APIs",
    ],
    perks: ["Mentor for the whole internship", "Ride credit"],
    benefits: ["Chance of a full-time offer"],
    applicationProcess:
      "Apply with a link to your GitHub. Shortlisted students get a 45-minute pairing session with the team.",
  },
  {
    author: "farhana.rahman4@example.com",
    position: "Site Reliability Engineer",
    company: "Brain Station 23",
    location: "Dhaka (Mohakhali)",
    salary: "BDT 90,000 – 1,30,000 / month",
    type: "Full-time",
    postedDaysAgo: 8,
    closesInDays: 22,
    applyLink: "https://brainstation-23.com/career/",
    description:
      "Keep client platforms in banking and telecom up and fast. You'll set up alerting, run load tests before launches and automate the boring parts of releases.",
    requirements: [
      "2+ years in operations or backend development",
      "Linux and networking basics",
      "Scripting in Bash or Python",
    ],
    perks: ["Flexible hours"],
    benefits: ["Health insurance", "Yearly increment"],
    applicationProcess: "Apply online. One technical interview, one practical exercise, one culture interview.",
  },
  {
    author: "imran.haque7@example.com",
    position: "Senior React Developer",
    company: "Shopify",
    location: "Remote (Bangladesh time zone welcome)",
    salary: "USD 4,000 – 5,500 / month",
    type: "Contract",
    postedDaysAgo: 12,
    closesInDays: 18,
    applyLink: "https://www.shopify.com/careers",
    description:
      "A 12-month contract on the merchant admin, with a good chance of extension. You'll work with a small team across Canada and Europe with about three hours of daily overlap.",
    requirements: [
      "5+ years of frontend work, 3+ with React",
      "TypeScript and GraphQL",
      "Writes clearly in English; most work is asynchronous",
    ],
    perks: ["Fully remote", "Home office budget"],
    benefits: [],
    applicationProcess: "Apply on the careers page. I can review your CV before you send it.",
  },
  {
    author: "tasnim.islam8@example.com",
    position: "QA Engineer (Automation)",
    company: "Therap BD",
    location: "Dhaka (Banani)",
    salary: "BDT 50,000 – 70,000 / month",
    type: "Full-time",
    postedDaysAgo: 4,
    closesInDays: 25,
    applyLink: "https://therapbd.com/career",
    description:
      "Write and maintain end-to-end tests for a healthcare documentation product used in the US. You'll work closely with developers to catch problems before release.",
    requirements: ["Selenium, Playwright or Cypress", "Knows Java or JavaScript", "Careful with details"],
    perks: ["Lunch and snacks"],
    benefits: ["Two festival bonuses", "Health insurance", "Provident fund"],
    applicationProcess: "Apply online; there's a written test at the office, then interviews.",
  },
  {
    author: "mahmud.karim9@example.com",
    position: "Machine Learning Engineer, On-device AI",
    company: "Samsung R&D",
    location: "Dhaka (Gulshan 2)",
    salary: "Negotiable",
    type: "Full-time",
    postedDaysAgo: 15,
    closesInDays: 6,
    applyLink: "https://research.samsung.com/srbd",
    description:
      "Help shrink speech and vision models to run on phones. You'll quantise and profile models, and work with the Korea team on what ships in the next Galaxy release.",
    requirements: [
      "MSc, or BSc with strong ML project work",
      "PyTorch and model optimisation (quantisation, pruning)",
      "C++ is a plus",
    ],
    perks: ["Paid conference trips"],
    benefits: ["Health insurance", "Yearly bonus"],
    applicationProcess: "Apply online. Expect a coding test and three interviews, one of them with the Korea team.",
  },
  {
    author: "shakib.hossain11@example.com",
    position: "Part-time Teaching Assistant, Web Development",
    company: "Enosis Solutions",
    location: "Online, evenings",
    salary: "BDT 15,000 / month",
    type: "Part-time",
    postedDaysAgo: 3,
    closesInDays: 12,
    applyLink: "https://www.enosisbd.com/careers/",
    description:
      "Help run our free evening bootcamp for university students: review assignments, answer questions on Discord and take one live session a week.",
    requirements: ["Comfortable with HTML, CSS and JavaScript", "Patient and clear when explaining", "About 10 hours a week"],
    perks: ["Fully online"],
    benefits: ["Certificate and reference letter"],
    applicationProcess: "Fill in the form on the careers page. A short call follows.",
  },
];

const DAY = 24 * 60 * 60 * 1000;

async function main() {
  await mongoose.connect(process.env.MONGO_URI);
  let created = 0;
  for (const { author, postedDaysAgo, closesInDays, ...job } of jobs) {
    const user = await User.findOne({ email: author }).select("_id");
    if (!user) {
      console.warn(`Skipped "${job.position}": ${author} isn't seeded`);
      continue;
    }
    if (await Recruitment.exists({ position: job.position, company: job.company })) continue;
    await Recruitment.create({
      ...job,
      author: user._id,
      postedAt: new Date(Date.now() - postedDaysAgo * DAY),
      expiresAt: new Date(Date.now() + closesInDays * DAY),
    });
    created++;
  }
  console.log(`Created ${created} job posts, skipped ${jobs.length - created}.`);
  await mongoose.disconnect();
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
