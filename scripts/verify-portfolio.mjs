import fs from "node:fs";
import path from "node:path";
import ts from "typescript";

const problems = [];
const check = (condition, message) => { if (!condition) problems.push(message); };
const source = fs.readFileSync("src/data/portfolio.ts", "utf8");
const compiled = ts.transpileModule(source, {
  fileName: "portfolio.ts",
  compilerOptions: { target: ts.ScriptTarget.ES2022, module: ts.ModuleKind.ESNext },
}).outputText;
const data = await import("data:text/javascript;base64," + Buffer.from(compiled).toString("base64"));

const { profile, projects, certificates, education, experience, filters } = data;
check(projects.length === 15, "Expected 15 documented repositories.");
check(new Set(projects.map((project) => project.id)).size === projects.length, "Duplicate project IDs.");
check(education.cgpa === "3.53 / 4.00", "CGPA must match the confirmed resume.");
check(profile.resume === "/resume.html", "Resume should point to the latest printable page.");
check(fs.existsSync("public/resume.html"), "Printable resume missing.");
check(fs.existsSync("public/me.jpg"), "Portrait missing.");
check(filters.some((filter) => filter.id === "all"), "Missing All filter.");
check(certificates.length >= 9, "Some certificate records are missing.");
check(experience.length >= 2 && experience.some((e) => e.org === "Success Factor") && experience.some((e) => e.org.includes("Mindbridge")), "Experience entries incomplete.");
const repoPattern = /^https:\/\/github\.com\/zulqarnain-saeed\/[A-Za-z0-9_.-]+\/?$/;
for (const project of projects) {
  check(Boolean(project.title && project.summary && project.detail), "Incomplete project: " + project.id);
  check(repoPattern.test(project.github), "Invalid repository URL for " + project.id);
  if (project.live) check(project.live.startsWith("https://"), "Invalid demo URL for " + project.id);
  if (project.image) check(fs.existsSync("public" + project.image), "Missing project image: " + project.image);
}
for (const certificate of certificates) {
  check(Boolean(certificate.title && certificate.issuer), "Incomplete certificate: " + certificate.id);
  try { check(new URL(certificate.href).protocol === "https:", "Insecure certificate link: " + certificate.id); }
  catch { problems.push("Invalid certificate URL: " + certificate.id); }
}
const resume = fs.readFileSync("public/resume.html", "utf8");
check(resume.includes("CGPA: 3.53/4.00"), "Printable CV has incorrect CGPA.");
check(resume.includes("window.print()"), "Print / Save as PDF button not connected.");
check(resume.includes("Interactive Operating System Simulator"), "Printable CV missing OS project.");
const page = fs.readFileSync("index.html", "utf8");
check(page.includes("/src/main.tsx"), "Vite application entry missing.");
check(page.includes("application/ld+json"), "Structured SEO metadata missing.");

const jsx = fs.readdirSync("src/components/site").filter((f) => f.endsWith(".tsx"))
  .map((f) => fs.readFileSync(path.join("src/components/site", f), "utf8")).join("\n")
  + fs.readFileSync("src/App.tsx", "utf8");
for (const id of ["top","about","work","skills","projects","education","experience","certificates","contact","explore","main"]) {
  check(jsx.includes('id="' + id + '"'), "Missing navigation target #" + id);
}
check(jsx.includes("window.location.href") && jsx.includes("mailto:"), "Contact form email action missing.");
check(jsx.includes("copyToClipboard("), "Clipboard fallback missing.");
check(jsx.includes("Dialog.Root"), "Project quick-view dialog missing.");
check(jsx.includes("aria-expanded"), "Expandable controls missing accessibility state.");

if (problems.length) {
  console.error("Portfolio checks FAILED:\n" + problems.map((p) => " - " + p).join("\n"));
  process.exitCode = 1;
} else {
  console.log("Portfolio checks passed: " + projects.length + " repositories, " + certificates.length +
    " certificates, " + experience.length + " roles, internal anchors, assets and CV route.");
}
