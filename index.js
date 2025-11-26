#!/usr/bin/env node
import chalk from "chalk";
import boxen from "boxen";

const resume = {
  name: "Hariom Jha",
  title: "Software Development Engineer",
  location: "India",
  email: "jhahariom040@gmail.com",
  website: "https://hariom-jha01.github.io/",
  github: "https://github.com/HARIOM-JHA01",
  linkedin: "https://www.linkedin.com/in/hariom-jha",
  summary:
    "I build delightful developer experiences and full-stack apps. I'm passionate about JS, open-source, and clean UX.",
  skills: ["JavaScript", "Node.js", "React", "TypeScript", "Testing", "CI/CD"],
  experience: [
    {
      company: "COMUNICACIONES AUDIOWEB SA, DE CV",
      role: "Software Engineer",
      period: "2025 — Present",
      bullets: ["Built features for both front-end and back-end"],
    },
  ],
  education: [
    {
      school: "Supreme Knowledge Foundation Group of Institutions",
      degree: "B.Tech Computer Science",
      year: "2025",
    },
  ],
};

const label = {
  name: chalk.bold.white(resume.name),
  title: chalk.green(resume.title),
  location: chalk.whiteBright(resume.location),
  email: chalk.cyan(resume.email),
  website: chalk.blueBright(resume.website),
  github: chalk.blue(resume.github),
  linkedin: chalk.blue(resume.linkedin),
};

function renderResume() {
  const lines = [];
  lines.push(`${label.name} — ${label.title}`);
  lines.push(`${label.location}   ${label.email}   ${label.website}`);
  lines.push("");
  lines.push(chalk.bold("Summary") + ": " + resume.summary);
  lines.push("");
  lines.push(chalk.bold("Skills") + ": " + resume.skills.join(", "));
  lines.push("");
  lines.push(chalk.bold("Experience:"));
  resume.experience.forEach((exp) => {
    lines.push(
      chalk.bold(exp.role) +
        " @ " +
        chalk.underline(exp.company) +
        " — " +
        chalk.dim(exp.period)
    );
    exp.bullets.forEach((b) => lines.push("  • " + b));
    lines.push("");
  });
  lines.push(chalk.bold("Education:"));
  resume.education.forEach((ed) => {
    lines.push(`${ed.degree}, ${ed.school} ${chalk.dim(ed.year)}`);
  });
  lines.push("");
  lines.push(`${chalk.bold("GitHub")}: ${label.github}`);
  lines.push(`${chalk.bold("LinkedIn")}: ${label.linkedin}`);

  const content = lines.join("\n");

  const boxed = boxen(content, {
    padding: 1,
    margin: 1,
    borderStyle: "round",
    borderColor: "cyan",
  });

  console.log(boxed);
}

function renderJSON() {
  console.log(JSON.stringify(resume, null, 2));
}

function showHelp() {
  console.log("Usage: hariom-jha [--json]");
  console.log("  --json  Output the resume as JSON");
  console.log("  --help  Show this help");
}

const args = process.argv.slice(2);
if (args.includes("--help") || args.includes("-h")) {
  showHelp();
  process.exit(0);
}

if (args.includes("--json")) {
  renderJSON();
  process.exit(0);
}

renderResume();
