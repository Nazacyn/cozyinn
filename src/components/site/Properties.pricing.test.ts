import { propertyRates } from "./Properties";

const orderedUnitNames = [
  "Garden Studio",
  "The Cozy Nest",
  "The Loft",
  "Poolside Studio",
  "The Executive",
  "The Couples Retreat",
  "City View Suite",
  "The Family Flat",
  "The Grand Suite",
  "The Penthouse",
];

const pricesByName = new Map(propertyRates.map(({ name, price }) => [name, price]));
const prices = propertyRates.map(({ price }) => price);

if (Math.min(...prices) !== 120 || Math.max(...prices) !== 300) {
  throw new Error("Nightly USD prices must span $120 to $300.");
}

let previousPrice = Number.NEGATIVE_INFINITY;
for (const name of orderedUnitNames) {
  const price = pricesByName.get(name);
  if (price === undefined || price <= previousPrice) {
    throw new Error("Nightly USD prices must preserve the existing unit price order.");
  }
  previousPrice = price;
}

console.log("Property pricing checks passed: USD $120–$300, with the original relative order.");