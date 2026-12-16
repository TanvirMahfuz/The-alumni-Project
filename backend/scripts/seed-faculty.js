// Seed the ICT department's faculty members for local development.
// Usage: node scripts/seed-faculty.js
// Uses MONGO_URI from the environment / .env. The list was copied from
// https://ict.mbstu.ac.bd/faculty-members (photos stay hosted there).
// Safe to re-run: a member whose name is already in the ICT department is updated, not duplicated.
import "dotenv/config";
import mongoose from "mongoose";
import { Faculty } from "../app/models/facultyModel.js";

const faculty = [
  {
    "name": "Dr. Muhammad Shahin Uddin",
    "position": "Professor",
    "email": "shahin.mbstu@gmail.com",
    "phone": [
      "01759852318"
    ],
    "image": "https://ict.mbstu.ac.bd/file-manager/view?path=ict.mbstu.ac.bd%2FDr.-Muhammad-Shahin-Uddin_1777985469_aa4e6ab2.jpeg",
    "profileUrl": "https://ict.mbstu.ac.bd/teacher/dr-muhammad-shahin-uddin",
    "department": "ICT"
  },
  {
    "name": "Dr. Sajjad Waheed",
    "position": "Professor",
    "email": "sajjad@mbstu.ac.bd",
    "phone": [
      "01787064807"
    ],
    "image": "https://ict.mbstu.ac.bd/file-manager/view?path=ict.mbstu.ac.bd%2FSajjad-Sir_1777985495_ff28531a.jpg",
    "profileUrl": "https://ict.mbstu.ac.bd/teacher/dr-sajjad-waheed",
    "department": "ICT"
  },
  {
    "name": "Dr. Monir Morshed",
    "position": "Professor and Chairman",
    "email": "monirmorshed.ict@mbstu.ac.bd",
    "phone": [
      "01793667714"
    ],
    "image": "https://ict.mbstu.ac.bd/file-manager/view?path=ict.mbstu.ac.bd%2Frsz_3monir_morshed_sir_1776875076_dd46aaea.jpg",
    "profileUrl": "https://ict.mbstu.ac.bd/teacher/dr-monir-morshed",
    "department": "ICT"
  },
  {
    "name": "Dr. Md. Ahsan Habib",
    "position": "Professor",
    "phone": [
      "01748929720"
    ],
    "image": "https://ict.mbstu.ac.bd/file-manager/view?path=ict.mbstu.ac.bd%2Fprof-dr-md-ahsan-habib_26020362004_7bb9c10c-bb8e-45df-bb8e-007724f9f227_1790677377_d4ddee94.jpg",
    "profileUrl": "https://ict.mbstu.ac.bd/teacher/dr-md-ahsan-habib",
    "researchInterests": [
      "Wireless Sensor Networks",
      "Directional Sensor Networks",
      "Internet of Things",
      "Software Defined Networking",
      "Routing Protocols",
      "5G Networking",
      "Mobile Cloud Computing",
      "Bioinformatics",
      "Data Mining",
      "Data Analytics",
      "Quantum-dot Cellular Automata",
      "Photonic Sensor"
    ],
    "bio": "Dr. Md. Ahsan Habib has been serving as a Professor of the Department of Information and Communication Technology (ICT) at Mawlana Bhashani Science and Technology University (MBSTU), Tangail, Bangladesh. He was the former Chairman of the ICT Department, Former Provost of a Residential Hall of MBSTU, Former Deputy Director of MBSTU Physical Education Department, Former Coordinator of MBSTU Cyber Center, Former Coordinator of PGD in ICT Program, etc. at Mawlana Bhashani Science and Technology University (MBSTU). Now, he is on lien leave from the University. Currently, Professor Dr. Md. Ahsan Habib is serving as the Chairman of the Department of Computer Science and Engineering at Bangladesh University of Business and Technology (BUBT). He is also serving as the Dean (Acting) of BUBT Research Graduate School. Previously, Dr. Md. Ahsan Habib served the Chairman of the Department of Computer Science and Engineering (CSE) and the Director of Center for Continuing Education at Green University of Bangladesh (GUB), Narayangonj, Bangladesh. Dr. Habib is a Senior Member of IEEE, and has served as the 2024 Chair of IEEE Computer Society Bangladesh Chapter. He was an Erasmus+ Visiting Scholar in Staffordshire University, UK during his Ph.D. study. Professor Dr. Md. Ahsan Habib is a Life Fellow of Institution of Engineers Bangladesh (IEB), Bangladesh Computer Society (BCS). He served as the Chairman of IEB Tangail Sub-Center and as the President of Lions Club of Dhaka Tangail Aristocrat. Dr. Habib serves as a reviewer, program committee member, editor in prestigious national and international conferences and journals. He has around 60+ research papers published in reputed journals and conference proceedings, and attended in around 50 national and international conferences, workshops, and seminars. Dr. Habib visited around 20 Universities in United Kingdom, Singapore, Japan, China, India, and Thailand. His research interest includes Wireless Sensor Network, Directional Sensor Networks, Internet of Things, Software Defined Networking, Routing Protocols, 5G Networking, Mobile Cloud Computing, Bioinformatics, Data Mining and Data Analytics, Quantum dot Cellular Automata, Photonic Sensor etc. Earlier, Dr. Habib worked at Hajee Mohammad Danesh Science and Technology University, Atish Dipanker University of Science and Technology, East Delta University, etc.",
    "department": "ICT"
  },
  {
    "name": "Dr. Mst. Nargis Akter",
    "position": "Professor",
    "email": "nargis_ict@mbstu.ac.bd",
    "phone": [
      "01701876194"
    ],
    "profileUrl": "https://ict.mbstu.ac.bd/teacher/dr-mst-nargis-akter",
    "department": "ICT"
  },
  {
    "name": "Dr. Mohammad Badrul Alam Miah",
    "position": "Professor",
    "email": "badrul.ict@mbstu.ac.bd",
    "phone": [
      "+8801712796569",
      "+8801746235725"
    ],
    "image": "https://ict.mbstu.ac.bd/file-manager/view?path=ict.mbstu.ac.bd%2FMohammad-badrul-Alam-Miah_1777985567_6513f260.jpg",
    "profileUrl": "https://ict.mbstu.ac.bd/teacher/dr-mohammad-badrul-alam-miah",
    "researchInterests": [
      "Machine Learning",
      "Deep Learning",
      "Data Mining",
      "Text Mining",
      "Neural Networks",
      "Natural Language Processing (NLP)",
      "Digital Signal Processing",
      "Bioinformatics",
      "Network Security",
      "Computer Vision",
      "Human-Computer Interaction (HCI)",
      "Pattern Recognition",
      "Image Processing"
    ],
    "bio": "Prof. Dr. Mohammad Badrul Alam Miah received a Ph.D. degree in Computer Science from the Faculty of Computing (FK) at Universiti Malaysia Pahang (UMP), Pahang, Malaysia, in 2023. He also received a B.Sc.(Engg.) and M.Sc.(Engg.) degrees in ICT from Mawlana Bhasani Science and Technology University (MBSTU), and an MIT degree from Jahangirnagar University (JU), Bangladesh. Now, He has been serving as a Professor in the Dept of ICT, MBSTU. He is the co-author of more than 60 journal and conference papers. His research interests include Machine Learning, Deep Learning, Data Mining, Text Mining, Neural Networks, Natural Language Processing (NLP), Digital Signal Processing, Bio-Informatics, Network Security, Computer Vision, Human-Computer Interaction (HCI), Pattern Recognition, and Image Processing.",
    "department": "ICT"
  },
  {
    "name": "Dr. Ziaur Rahman",
    "position": "Professor",
    "email": "zia@mbstu.ac.bd",
    "image": "https://ict.mbstu.ac.bd/file-manager/view?path=ict.mbstu.ac.bd%2Fpro_1782018347_949d607e.jpg",
    "profileUrl": "https://ict.mbstu.ac.bd/teacher/dr-ziaur-rahman",
    "researchInterests": [
      "Privacy-preserving IoT Security",
      "Blockchain Technology",
      "Edge Machine Learning",
      "Software Security"
    ],
    "bio": "Prof. Dr. Ziaur Rahman is an academic, researcher, and software development professional with over 12 years of experience in higher education, research, and industry-oriented technology development. He currently serves as a Full Professor at the Department of Information and Communication Technology (ICT), Mawlana Bhashani Science and Technology University (MBSTU), Bangladesh. In addition to his academic responsibilities, he serves as the Director of the Cyber Security Center, the Secretary and Primary Research Contact of the Quality Review and Ranking Committee (QRRC), and the Student Advisor of the Department of ICT at MBSTU. As a course coordinator, Prof. Rahman designs and delivers courses in computer programming, software engineering, and cybersecurity. His research interests encompass privacy-preserving IoT security, blockchain technology, edge machine learning, and software security, with a strong focus on developing secure, scalable, and efficient solutions for emerging Industry 4.0 challenges. Prof. Rahman earned his PhD in Cybersecurity from RMIT University, Australia, where he received the prestigious Higher Degree by Research Award and his doctoral thesis was recognized as outstanding, placing it among the top 5% of submissions. Following his doctoral studies, he served as a Research Fellow in Cybersecurity at Queensland University of Technology (QUT) and Charles Sturt University (CSU), Australia with the Cyber Security Cooperative Research Centre. Passionate about bridging academia and industry, Prof. Rahman is an enthusiastic lifelong learner who has completed several professional certifications and advanced training programs, including Infosec Certified Cloud Security Professional (CCSP), IBM Penetration Testing, Threat Hunting, Cryptography and Security, AWS Compliance, and Governance for AI Solutions. Together with his research collaborators, Prof. Rahman has published extensively in leading international journals and conferences. He maintains active professional affiliations with the Association for Computing Machinery (ACM), Australian Computer Society (ACS), Australian Information Security Association (AISA), Institution of Engineers Bangladesh (IEB), and Institute of Electrical and Electronics Engineers (IEEE). He also serves as the Convener of the BASIS Student Forum, Bangladesh. He has been the Founding Chair of the Systems Security and Innovation (SSI) Lab at MBSTU, a research hub focused on advancing cybersecurity, software systems, and emerging digital technologies. As a Lead Organizer, Prof. Rahman is serving as the Secretary of the Technical Program Committee (TPC) of the International Conference on Engineering and Frontier Technologies (ICEFronT 2026) in partnership with the ACM International Conference Proceedings Series. He has also contributed as a Program Committee Member for various international conferences, an Associate Editor of a JCR Q1-ranked journal, and a reviewer for several top-tier journals. Professional Certifications: 🏅 IBM Generative AI: Introduction and Application — IBM, 2026 🏅 IBM Java Developer Certification — IBM, 2026 🏅 Certified Cloud Security Professional (CCSP) — Infosec, 2025 🏅 Cybersecurity Case Studies and Capstone Project — IBM, 2025 🏅 Information Security Fundamentals — EC-Council, 2025 🏅 Penetration Testing, Threat Hunting, and Cryptography — IBM, 2025 🏅 Prompt Engineering for Large Language Models — Vanderbilt University, 2025 🏅 Security, Compliance, and Governance for AI Solutions — Amazon Web Services (AWS), 2025 🏅 Session & Risk Management — Skillsoft, 2024 🏅 ISC2 Candidate — ISC2, 2024–2025 ℹ️ LinkedIn : https://www.linkedin.com/in/ziaiut/ 👨🏻‍💼 GitHub Portfolio : https://rahmanziaur.github.io/",
    "department": "ICT"
  },
  {
    "name": "Dr. Md. Abir Hossain",
    "position": "Professor",
    "email": "abir.hossain@mbstu.ac.bd",
    "phone": [
      "+8801719257385"
    ],
    "image": "https://ict.mbstu.ac.bd/file-manager/view?path=ict.mbstu.ac.bd%2Fabir-sir-new-new_1777985619_659e4e09.jpeg",
    "profileUrl": "https://ict.mbstu.ac.bd/teacher/dr-md-abir-hossain",
    "researchInterests": [
      "6G Communication",
      "5G ultra-reliable low-latency communication (URLLC)",
      "Machine Learning",
      "Underwater Wireless Sensor Networks",
      "Wireless Sensor Networks"
    ],
    "bio": "Dr. Md. Abir Hossain received his Bachelor's degree in Information and Communication Technology (ICT) from Mawlana Bhashani Science and Technology University (MBSTU), Bangladesh, in 2011, and his Master’s degree from the Institute of Information and Communication Technology (IICT), Bangladesh University of Engineering and Technology (BUET), in 2017. He completed his doctoral (Ph.D.) degree at Waseda University in 2020. He has been serving as a Professor since June 2025 in the Department of Information and Communication Technology (ICT) at Mawlana Bhashani Science and Technology University (MBSTU), Bangladesh. His research interests include 6G communication, 5G ultra-reliable and low-latency communication (URLLC), Machine Learning, Underwater Wireless Sensor Networks, and Wireless Sensor Networks.",
    "department": "ICT"
  },
  {
    "name": "Dr. Nazrul Islam",
    "position": "Associate Professor",
    "email": "nazrul@mbstu.ac.bd",
    "phone": [
      "01721-259140"
    ],
    "image": "https://ict.mbstu.ac.bd/file-manager/view?path=ict.mbstu.ac.bd%2FPP_NI_1777985635_e2ce0ca0.jpg",
    "profileUrl": "https://ict.mbstu.ac.bd/teacher/dr-nazrul-islam",
    "bio": "Dr. Nazrul Islam is an Associate Professor in the Department of Information and Communication Technology (ICT) at Mawlana Bhashani Science and Technology University, Bangladesh, where he has been serving since 2014 and currently contributes to academic leadership as Deputy Director of the Students’ Welfare and Counseling Centre. He earned his PhD in Information Technology from Jahangirnagar University and holds an MSc in Electrical Engineering with a specialization in Telecommunication Systems from Blekinge Institute of Technology, Sweden. His research interests span machine learning, plasmonic and SPR biosensors, and communication networks, with a strong focus on applying intelligent computational techniques to sensing and biomedical applications. Dr. Islam has published extensively in high-impact international journals and IEEE conferences and is actively involved in funded research projects related to biosensor development and smart grid–IoT technologies and reflecting his engagement with both the global research community and national academic development.",
    "department": "ICT"
  },
  {
    "name": "Bikash Kumar Paul",
    "position": "Assistant Professor",
    "email": "bikash@mbstu.ac.bd",
    "phone": [
      "01737571758"
    ],
    "image": "https://ict.mbstu.ac.bd/file-manager/view?path=ict.mbstu.ac.bd%2FBikash-Kumar-Paul_1777985663_4fc3e9d9.jpg",
    "profileUrl": "https://ict.mbstu.ac.bd/teacher/bikash-kumar-paul-1",
    "researchInterests": [
      "Computational Bioinformatics",
      "Health Informatics",
      "Data Science",
      "Biosensors",
      "Micro-structured Photonic Crystal Fiber",
      "Terahertz Technology"
    ],
    "bio": "Bikash Kumar Paul received his B.Sc. and M.Sc. degrees in Engineering from the Department of Information and Communication Technology (ICT) at Mawlana Bhashani Science and Technology University (MBSTU), Tangail-1902, Bangladesh, in 2017 and 2019, respectively. He began his academic career as a faculty member in the Department of Computer Science and Engineering at Ranada Prasad Shaha University, Narayanganj. Subsequently, he served as a full-time lecturer in the Department of Software Engineering at Daffodil International University, Dhaka. After that, he was promoted to senior lecturer in the same department. In 2020, he returned to his Alma mater and joined as a lecturer in the Department of ICT and he is serving as an Assistant Professor till now. His research interests encompass Computational Bioinformatics, Health Informatics, Data Science, Biosensors, Micro-structured photonic crystal fiber, and Terahertz technology. Paul has contributed extensively to the scientific community, authoring and co-authoring numerous international scientific papers and conference presentations. He is also an active reviewer for esteemed journals published by IEEE, Elsevier, Springer, Wiley, World Scientific, IET, OSA, SPIE, Hindawi, MDPI, and Frontiers, among others. Nonetheless, He has been an active member of the world's largest technical professional organization, the Institute of Electrical and Electronics Engineers (IEEE), since 2015 and is the founding vice chair of the IEEE MBSTU student branch.",
    "department": "ICT"
  },
  {
    "name": "Mr. Mahedi Hasan",
    "position": "Lecturer",
    "email": "m.hasan@mbstu.ac.bd",
    "phone": [
      "+8801752-757449"
    ],
    "image": "https://ict.mbstu.ac.bd/file-manager/view?path=ict.mbstu.ac.bd%2FMahedi-Hasan-e1730027762202_1777985682_2138681d.jpg",
    "profileUrl": "https://ict.mbstu.ac.bd/teacher/mr-mahedi-hasan",
    "researchInterests": [
      "Bayesian Inference",
      "Data Science",
      "Machine Learning",
      "Natural Language Processing (NLP)"
    ],
    "bio": "Mahedi Hasan received a B.Sc. (Eng.) degree in information and communication technology from Mawlana Bhashani Science and Technology University (MBSTU), Tangail, Bangladesh, in 2013, and an M.Sc. degree in database technology from Saint Petersburg State University, Russia, in 2016. He is currently working as a lecturer in the Information and Communication Technology (ICT) department of Mawlana Bhasani Science and Technology University (MBSTU), Bangladesh. He previously worked as a lecturer with the Computer Science and Engineering department of Jashore University of Science and Technology University (JUST), Bangladesh since April 2022 and with the Department of Computer Science and Engineering (CSE), National Institute of Textile Engineering and Research (NITER), Dhaka, Bangladesh since March 2020. His research interests include Bayesian Inference, Data Science, Machine Learning (ML), and Natural Language Processing (NLP).",
    "department": "ICT"
  },
  {
    "name": "Mr. Md. Anowar Kabir",
    "position": "Lecturer",
    "email": "anowarkabir.ict@mbstu.ac.bd",
    "phone": [
      "+8801747-345676"
    ],
    "image": "https://ict.mbstu.ac.bd/file-manager/view?path=ict.mbstu.ac.bd%2FMd.-Anowar-Kabir_1777985703_b66f8355.png",
    "profileUrl": "https://ict.mbstu.ac.bd/teacher/mr-md-anowar-kabir",
    "researchInterests": [
      "Machine Learning",
      "Optical Communication",
      "Optical Multiplexing",
      "Biosensors",
      "Bioinformatics"
    ],
    "bio": "Md. Anowar Kabir received his B.Sc. (Engg.) and M.Sc. (Engg.) degrees from the Department of Information and Communication Technology (ICT) at Mawlana Bhashani Science and Technology University (MBSTU), Tangail, Bangladesh, in 2020 and 2023, respectively. He began his academic career as a faculty member in the Department of Computing and Information System at Daffodil International University (DIU), Ashulia, Dhaka. Subsequently, he joined Rupali Bank PLC as a Senior Officer (Assistant Programmer). Since 2024, he has been working as a Lecturer in the Department of ICT at MBSTU, Bangladesh. His research interests encompass Machine Learning, Optical Communication, Optical Multiplexing, Biosensors, and Bioinformatics.",
    "department": "ICT"
  },
  {
    "name": "Mr. Ali Newaz Bahar",
    "position": "Associate Professor",
    "email": "bahar.ict@mbstu.ac.bd",
    "phone": [
      "01717531461",
      "+16399987397"
    ],
    "image": "https://ict.mbstu.ac.bd/file-manager/view?path=ict.mbstu.ac.bd%2Fman_1778608010_6c45d537.png",
    "profileUrl": "https://ict.mbstu.ac.bd/teacher/mr-ali-newaz-bahar",
    "department": "ICT"
  },
  {
    "name": "Kawsar Ahmed",
    "position": "Assistant Professor",
    "email": "kawsar.ict@mbstu.ac.bd",
    "phone": [
      "01558514862",
      "+13062039536"
    ],
    "image": "https://ict.mbstu.ac.bd/file-manager/view?path=ict.mbstu.ac.bd%2FMr.-Kawsar-Ahmed_1778608089_7c62dcd9.jpg",
    "profileUrl": "https://ict.mbstu.ac.bd/teacher/kawsar-ahmed",
    "department": "ICT"
  },
  {
    "name": "Mr. S. M. Shamim",
    "position": "Assistant Professor",
    "email": "shamim@mbstu.ac.bd",
    "phone": [
      "01727175648"
    ],
    "image": "https://ict.mbstu.ac.bd/file-manager/view?path=ict.mbstu.ac.bd%2FIMG-20240602-WA0002-1-2_1778608089_be25752f.jpg",
    "profileUrl": "https://ict.mbstu.ac.bd/teacher/mr-s-m-shamim",
    "researchInterests": [
      "Information Security",
      "Cryptography",
      "Machine Learning"
    ],
    "bio": "S. M. Shamim received his B.Sc. (Engineering) and M.Sc. (Engineering) degrees in Information and Communication Technology (ICT) from Mawlana Bhashani Science and Technology University (MBSTU), Dhaka, Bangladesh, where he achieved 1st class 1st position in both programs. He is currently serving as an Assistant Professor in the Department of ICT at MBSTU. He is also pursuing his Ph.D. at Okayama University in Japan as a recipient of the prestigious MEXT Scholarship. His research interests include Information Security, Cryptography, and Machine Learning, with a particular focus on designing secure, efficient, and intelligent computational systems.",
    "department": "ICT"
  },
  {
    "name": "Mr. Md. Tanvir Rahman",
    "position": "Assistant Professor",
    "email": "tanvirrahman@mbstu.ac.bd",
    "phone": [
      "+8801834172219"
    ],
    "image": "https://ict.mbstu.ac.bd/file-manager/view?path=ict.mbstu.ac.bd%2FTanvir_1786875075_b3f9084e.JPG",
    "profileUrl": "https://ict.mbstu.ac.bd/teacher/mr-md-tanvir-rahman",
    "researchInterests": [
      "Neurocognition",
      "Deep Learning",
      "Health Informatics"
    ],
    "department": "ICT"
  }
];

async function main() {
  await mongoose.connect(process.env.MONGO_URI);
  let created = 0;
  let updated = 0;
  for (const member of faculty) {
    const result = await Faculty.updateOne(
      { name: member.name, department: member.department },
      { $set: member },
      { upsert: true, runValidators: true }
    );
    if (result.upsertedCount) created++;
    else if (result.modifiedCount) updated++;
  }
  console.log(`Faculty: ${created} added, ${updated} updated, ${faculty.length - created - updated} unchanged.`);
  await mongoose.disconnect();
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
