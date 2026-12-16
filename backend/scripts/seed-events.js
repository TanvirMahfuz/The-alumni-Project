// Seed upcoming alumni events for local development.
// Usage: node scripts/seed-events.js
// Uses MONGO_URI from the environment / .env. Run seed-users.js first: organizers and
// attendees are seeded alumni. Safe to re-run: events whose title already exists are skipped.
import "dotenv/config";
import mongoose from "mongoose";
import Event from "../app/models/eventModel.js";
import User from "../app/models/userModel.js";

// `inDays` is counted from today, so the events stay upcoming whenever this runs
const events = [
  {
    title: "MBSTU ICT Alumni Reunion 2027",
    inDays: 45,
    time: "10:00 AM",
    location: "MBSTU Central Auditorium, Tangail",
    category: "meeting",
    isFree: true,
    isFeatured: true,
    description:
      "The yearly get-together for every batch: campus tour in the morning, lunch with former teachers, and a photo session by class in the afternoon.",
  },
  {
    title: "From Campus to Code Review: Your First Year in Industry",
    inDays: 12,
    time: "7:30 PM",
    location: "Online (Google Meet)",
    category: "webinar",
    isFree: true,
    description:
      "Alumni from Brain Station 23, SELISE and Pathao talk about what changed between final-year projects and shipping production code, and answer questions from current students.",
  },
  {
    title: "Hands-on Docker and Kubernetes Workshop",
    inDays: 20,
    time: "2:00 PM",
    location: "ICT Lab 3, MBSTU",
    category: "workshop",
    isFree: false,
    description:
      "Bring a laptop. We'll containerise a small Node.js app, then deploy it to a local Kubernetes cluster. Basic command-line experience is enough.",
  },
  {
    title: "Inter-Batch Hackathon: Build for Tangail",
    inDays: 60,
    time: "9:00 AM",
    location: "MBSTU Academic Building 2",
    category: "hackathon",
    isFree: true,
    isFeatured: true,
    description:
      "24 hours, teams of up to four mixing students and alumni. Build something useful for local businesses or the university. Mentors from bKash and Kaz Software on site.",
  },
  {
    title: "Career Talk: Breaking into Machine Learning",
    inDays: 8,
    time: "4:00 PM",
    location: "Seminar Room, ICT Department",
    category: "seminar",
    isFree: true,
    description:
      "What ML roles actually look like day to day, which skills hiring teams check for, and how to build a portfolio while still at university.",
  },
  {
    title: "Mock Interview Day",
    inDays: 27,
    time: "11:00 AM",
    location: "ICT Department, Rooms 201–204",
    category: "training",
    isFree: true,
    description:
      "One-to-one technical and behavioural mock interviews with alumni engineers, followed by written feedback. Sign up early: places are limited to 40 students.",
  },
  {
    title: "Bangladesh Tech Careers Conference",
    inDays: 75,
    time: "9:30 AM",
    location: "International Convention City Bashundhara, Dhaka",
    category: "conference",
    isFree: false,
    isFeatured: true,
    description:
      "A full day of talks on cloud, fintech and product engineering in Bangladesh. MBSTU alumni get a group discount; meet at the alumni table during lunch.",
  },
  {
    title: "Intra-University Programming Contest",
    inDays: 34,
    time: "10:00 AM",
    location: "ICT Lab 1 and Lab 2, MBSTU",
    category: "contest",
    isFree: true,
    description:
      "ICPC-style contest, teams of three. Problems set by alumni who competed at the regional level. Prizes for the top three teams and the best first-year team.",
  },
  {
    title: "Open Source Contribution Sprint",
    inDays: 16,
    time: "3:00 PM",
    location: "Online (Discord)",
    category: "workshop",
    isFree: true,
    description:
      "Pick a beginner-friendly issue, pair with an alumni maintainer, and open your first pull request in an afternoon.",
  },
  {
    title: "Alumni Mentorship Programme Kick-off",
    inDays: 5,
    time: "6:00 PM",
    location: "Online (Zoom)",
    category: "meeting",
    isFree: true,
    description:
      "Meet your mentor for the spring term. We'll explain how the programme works, set goals for the first month, and agree on how often to meet.",
  },
];

// Organizers and attendees are seeded alumni (see seed-users.js)
const ORGANIZER_EMAILS = [
  "arif.hossain1@example.com",
  "ayesha.akter10@example.com",
  "farhana.rahman4@example.com",
  "nusrat.chowdhury2@example.com",
  "tanvir.uddin3@example.com",
];

const atMidnight = (inDays) => {
  const d = new Date();
  d.setHours(0, 0, 0, 0);
  d.setDate(d.getDate() + inDays);
  return d;
};

const run = async () => {
  await mongoose.connect(process.env.MONGO_URI);

  const organizers = await User.find({ email: { $in: ORGANIZER_EMAILS } }).select("_id");
  const alumni = await User.find({ email: /@example\.com$/ }).select("_id");
  if (organizers.length === 0) {
    throw new Error("No seeded alumni found. Run scripts/seed-users.js first.");
  }

  let created = 0;
  let skipped = 0;
  for (const [i, { inDays, ...event }] of events.entries()) {
    if (await Event.exists({ title: event.title })) {
      skipped++;
      continue;
    }
    // A different handful of alumni already signed up for each event
    const attendees = alumni.filter((_, k) => (k + i) % 4 === 0).slice(0, 3 + (i % 6));
    await Event.create({
      ...event,
      date: atMidnight(inDays),
      organizer: organizers[i % organizers.length]._id,
      onBoard: attendees.map((u) => u._id),
    });
    created++;
  }

  const total = await Event.countDocuments();
  console.log(`Created ${created}, skipped ${skipped} existing. Total events in DB: ${total}`);
  await mongoose.disconnect();
};

run().catch(async (err) => {
  console.error(err);
  await mongoose.disconnect();
  process.exit(1);
});
