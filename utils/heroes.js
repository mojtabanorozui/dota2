import { readFileSync } from "fs";
import { fileURLToPath } from "url";
import { dirname, join } from "path";

const __dirname = dirname(fileURLToPath(import.meta.url));
const { heroes } = JSON.parse(
  readFileSync(join(__dirname, "../data/heroes.json"), "utf-8")
);

function normalize(input) {
  return input.trim().toLowerCase().replace(/[^a-z0-9]/g, "");
}

const heroLookup = new Map();

for (const hero of heroes) {
  const keys = new Set([
    normalize(hero.name),
    normalize(hero.internalName),
    ...hero.aliases.map(normalize),
  ]);

  for (const key of keys) {
    if (key) heroLookup.set(key, hero);
  }
}

export function findHero(input) {
  if (!input?.trim()) return null;
  return heroLookup.get(normalize(input)) ?? null;
}

export function getAllHeroNames() {
  return heroes.map((hero) => hero.name).sort();
}
