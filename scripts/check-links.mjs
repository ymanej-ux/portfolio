// Checks every link and image in the HTML files of the folder you are in.
// Run: node scripts/check-links.mjs
// It only reads files and asks websites "are you there?". It changes nothing.

import { existsSync, readdirSync, readFileSync } from "node:fs";
import path from "node:path";

const SKIP_FOLDERS = ["node_modules", ".git"];
const TIMEOUT = 20000; // wait at most 20 seconds for each website

function findHtmlFiles(folder) {
  return readdirSync(folder, { withFileTypes: true }).flatMap((item) => {
    const full = path.join(folder, item.name);
    if (item.isDirectory()) return SKIP_FOLDERS.includes(item.name) ? [] : findHtmlFiles(full);
    return item.name.endsWith(".html") ? [full] : [];
  });
}

// Read a page without its comments and scripts, so example code is not checked.
// "preconnect" and "dns-prefetch" are only hints for the browser, not pages to open.
function readPage(file) {
  return readFileSync(file, "utf8")
    .replace(/<!--[\s\S]*?-->/g, "")
    .replace(/<link\b[^>]*\b(preconnect|dns-prefetch)\b[^>]*>/gi, "")
    .replace(/(<script\b[^>]*>)[\s\S]*?<\/script>/gi, "$1");
}

// Returns "ok", "broken: why" or "unsure: why"
async function checkWebsite(url) {
  try {
    const response = await fetch(url, { signal: AbortSignal.timeout(TIMEOUT) });
    await response.body?.cancel(); // we only need the answer code, not the page
    if (response.ok) return "ok";
    if (response.status === 404 || response.status === 410) return "broken: page not found (" + response.status + ")";
    // For example LinkedIn answers 999 to every script, even when the page is fine
    return "unsure: the website answered " + response.status + ", open it yourself";
  } catch (error) {
    if (error.cause?.code === "ENOTFOUND") return "broken: this website address does not exist";
    return "unsure: no answer (" + (error.cause?.code || error.name) + "), open it yourself";
  }
}

function checkLocal(link, file) {
  const [address, anchor] = link.split("#");
  const name = decodeURIComponent(address.split("?")[0]);
  let target = name === "" ? file : path.join(name.startsWith("/") ? "." : path.dirname(file), name);
  if (name.endsWith("/")) target = path.join(target, "index.html");
  if (!existsSync(target)) return "broken: file not found";
  if (anchor && target.endsWith(".html")) {
    const ids = [...readPage(target).matchAll(/\sid\s*=\s*["']([^"']+)["']/gi)].map((match) => match[1]);
    if (!ids.includes(decodeURIComponent(anchor))) return 'broken: no element with id="' + anchor + '"';
  }
  return "ok";
}

const files = findHtmlFiles(".");
const websites = new Map(); // remember answers, so the same address is asked only once
const problems = [];
let total = 0;

for (const file of files) {
  const links = [...readPage(file).matchAll(/\s(?:href|src|poster)\s*=\s*["']([^"']*)["']/gi)]
    .map((match) => match[1].trim().replaceAll("&amp;", "&"))
    .filter((link) => link !== "" && !/^(mailto|tel|data|javascript):/i.test(link));

  for (const link of new Set(links)) {
    total++;
    let result;
    if (/^(https?:)?\/\//i.test(link)) {
      const url = link.startsWith("//") ? "https:" + link : link;
      if (!websites.has(url)) websites.set(url, await checkWebsite(url));
      result = websites.get(url);
    } else {
      result = checkLocal(link, file);
    }
    if (result !== "ok") problems.push(file + " -> " + link + " -> " + result);
  }
}

console.log("Checked " + total + " links in " + files.length + " HTML files.");
console.log("Broken: " + problems.filter((line) => line.includes("-> broken:")).length);
console.log("Unsure: " + problems.filter((line) => line.includes("-> unsure:")).length);
problems.forEach((line) => console.log("- " + line));
