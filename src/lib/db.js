import fs from "fs";
import path from "path";

const DATA_DIR = path.join(process.cwd(), "data");
const PROFILES_FILE = path.join(DATA_DIR, "profiles.json");
const SWIPES_FILE = path.join(DATA_DIR, "swipes.json");
const MATCHES_FILE = path.join(DATA_DIR, "matches.json");

function ensureDir() {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
}

function readJSON(filepath, fallback) {
  try {
    return JSON.parse(fs.readFileSync(filepath, "utf-8"));
  } catch {
    return fallback;
  }
}

function writeJSON(filepath, data) {
  ensureDir();
  fs.writeFileSync(filepath, JSON.stringify(data, null, 2));
}

export function getProfiles() {
  return readJSON(PROFILES_FILE, []);
}

export function getSwipes() {
  return readJSON(SWIPES_FILE, {});
}

export function getMatches() {
  return readJSON(MATCHES_FILE, []);
}

export function saveSwipes(swipes) {
  writeJSON(SWIPES_FILE, swipes);
}

export function saveMatches(matches) {
  writeJSON(MATCHES_FILE, matches);
}
