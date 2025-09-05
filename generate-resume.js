const fs = require("fs");
const PDFDocument = require("pdfkit");

const doc = new PDFDocument({ margin: 50 });
doc.pipe(fs.createWriteStream("public/resume.pdf"));

// Header
doc.fontSize(20).text("Amandeep Tripathy", { align: "center" });
doc.moveDown();
doc.fontSize(12).text("+91 6370548129 | amandeeptripathy2025@yahoo.com", { align: "center" });
doc.text("LinkedIn | GitHub | amandeeptripathy.te23@bmsce.ac.in", { align: "center" });
doc.moveDown(2);

// Section: Summary
doc.fontSize(14).text("Summary", { underline: true });
doc.fontSize(11).text(
  "Motivated and technically adept B.Tech student in Electronics and Telecommunication Engineering with strong foundations in C++, Python, and hardware description languages. Ex-Co-founder of Rootzeros, a financial content platform, with proven experience in full-stack development, business strategy, and marketing. Skilled in leading projects such as Instapark and BlurChat, integrating technical execution with business growth. Adept at translating technical ideas into tangible business value, managing crises, and driving innovation across interdisciplinary domains."
);
doc.moveDown(1.5);

// Section: Education
doc.fontSize(14).text("Education", { underline: true });
doc.fontSize(11).text(
  "Bachelor of Technology (B.Tech), Electronics & Telecommunication Engineering\nB.M.S. College of Engineering (BMSCE), Bangalore | Aug 2023 – Present\nGPA: 7.78/10.0 (till 2nd year)\n\nClass XII (KSEAB – Karnataka State Board, Science)\nMEDHA PU Science College, Hubli, Karnataka | 2023\nPercentage: 84.9%\n\nClass X (CBSE)\nB.J.E.M School, Bhubaneswar, Odisha | 2021\nPercentage: 91.8%"
);
doc.moveDown(1.5);

// Section: Experience & Projects
doc.fontSize(14).text("Experience & Projects", { underline: true });
doc.fontSize(11).text(
  "Ex-Co-founder – Rootzeros | Bengaluru | Oct 2023 – Jan 2024\n• Co-founded a financial content platform simplifying stock market concepts.\n• Focused on marketing, growth strategy, and full-stack development.\n\nBusiness Development Intern – Bytedocker | Jul 2025 – Aug 2025\n• Conducted market research and supported client outreach initiatives.\n\nFounder & CMO – Instapark | Oct 2024 – May 2025\n• Designed and developed a full-stack smart parking system with IoT sensors.\n• Led architecture design and digital marketing.\n\nFull-Stack Developer – BlurChat & Mohallamart | Aug 2024 – Present\n• Built and deployed full-stack systems.\n• Collaborated on features, debugging, and deployment."
);
doc.moveDown(1.5);

// Section: Research
doc.fontSize(14).text("Research & Publications", { underline: true });
doc.fontSize(11).text(
  "• “A Smart Parking System with IoT Sensors” – Research paper on Instapark system design.\n• “Enhanced Deepfake Detection through Temporal Analysis and Face Recognition” – Co-authored with Dr. Rajeshwari Hegde."
);
doc.moveDown(1.5);

// Section: Skills
doc.fontSize(14).text("Technical Skills", { underline: true });
doc.fontSize(11).text(
  "Programming Languages: C++, Python, Verilog HDL\nTools & Platforms: Vivado, Keilvision (ARM), VLSI Design, GitHub Pages\nWeb Development: Full-stack Development"
);
doc.moveDown(1.5);

// Section: Activities
doc.fontSize(14).text("Leadership & Activities", { underline: true });
doc.fontSize(11).text(
  "• Deputy CR, BMSCE (2023–2024)\n• Business Development Manager, Bytedocker (Current)\n• Member, BMS Model United Nations Society (BMSMUNSOC)\n• Creator & Contributor – YouTube & Beat Kingdom"
);
doc.moveDown(1.5);

// Section: Languages
doc.fontSize(14).text("Languages", { underline: true });
doc.fontSize(11).text(
  "Fluent: English, Hindi, Odia, Kannada\nLimited Working Proficiency: Bengali, Punjabi, French, Kiswahili"
);

// Finish
doc.end();
console.log("✅ Resume PDF generated at public/resume.pdf");
