/* Skinny Sip
   Estimated Starbucks builds. Grande vanilla latte anchors:
   hot 250 cal, iced 190 cal. Everything else is milk + pumps + toppings. */

const MILKS = {
  two: { name: "2% milk", cal: 15.25, protein: 1.15, sugar: 1.5 },
  nonfat: { name: "nonfat milk", cal: 10.4, protein: 1.15, sugar: 1.45 },
  whole: { name: "whole milk", cal: 18.6, protein: 1, sugar: 1.5 },
  breve: { name: "half & half", cal: 39, protein: 0.9, sugar: 1 },
  almond: { name: "almond milk", cal: 7.6, protein: 0.12, sugar: 0.7 },
  oat: { name: "oat milk", cal: 17, protein: 0.35, sugar: 1.2 },
  coconut: { name: "coconut milk", cal: 11, protein: 0.1, sugar: 0.85 },
  soy: { name: "soy milk", cal: 13.5, protein: 0.9, sugar: 0.6 },
  eggnog: { name: "eggnog", cal: 34, protein: 0.9, sugar: 3.4 },
  none: { name: "no milk", cal: 0, protein: 0, sugar: 0 },
};

const MILK_OPTIONS = ["two", "nonfat", "whole", "almond", "oat", "soy", "coconut", "breve", "eggnog", "none"];

const SWEETS = {
  none: { name: "no syrup", cal: 0, sugar: 0 },
  sfVanilla: { name: "sugar-free vanilla", cal: 0, sugar: 0, swappable: true },
  vanilla: { name: "vanilla syrup", cal: 20, sugar: 5, swappable: true, sfClose: "sfVanilla" },
  caramel: { name: "caramel syrup", cal: 20, sugar: 5, swappable: true },
  hazelnut: { name: "hazelnut syrup", cal: 20, sugar: 5, swappable: true },
  brownSugar: { name: "brown sugar syrup", cal: 20, sugar: 5, swappable: true },
  classic: { name: "classic syrup", cal: 20, sugar: 5, swappable: true, sfClose: "sfVanilla" },
  peppermint: { name: "peppermint syrup", cal: 20, sugar: 5, swappable: true, holiday: true },
  chestnut: { name: "chestnut praline syrup", cal: 20, sugar: 5, swappable: true, holiday: true },
  sugarCookie: { name: "sugar cookie syrup", cal: 20, sugar: 5, swappable: true, holiday: true },
  gingerbread: { name: "gingerbread syrup", cal: 20, sugar: 5, swappable: true, holiday: true },
  mocha: { name: "mocha sauce", cal: 35, sugar: 6, identity: true },
  whiteMocha: { name: "white mocha sauce", cal: 50, sugar: 10, identity: true },
  toastedWhite: { name: "toasted white mocha", cal: 50, sugar: 10, identity: true },
  caramelBrulee: { name: "caramel brulée sauce", cal: 40, sugar: 8, identity: true },
  pumpkin: { name: "pumpkin sauce", cal: 40, sugar: 8, identity: true },
  chai: { name: "chai concentrate", cal: 30, sugar: 8, identity: true },
  matcha: { name: "sweetened matcha", cal: 35, sugar: 7, identity: true, unit: "scoops" },
};

const SWEET_OPTIONS = [
  "sfVanilla", "vanilla", "caramel", "hazelnut", "brownSugar", "classic",
  "peppermint", "chestnut", "sugarCookie", "gingerbread",
  "mocha", "whiteMocha", "toastedWhite", "caramelBrulee", "pumpkin", "chai", "matcha",
];

const TOPPINGS = {
  whip: {
    name: "whipped cream",
    cal: {
      hot: { short: 40, tall: 50, grande: 60, venti: 80 },
      iced: { tall: 70, grande: 100, venti: 120, short: 40 },
    },
    sugar: {
      hot: { short: 2, tall: 3, grande: 3, venti: 4 },
      iced: { tall: 3, grande: 4, venti: 5, short: 2 },
    },
    protein: 1,
  },
  drizzle: {
    name: "caramel drizzle",
    cal: { short: 10, tall: 15, grande: 20, venti: 30 },
    sugar: { short: 2, tall: 3, grande: 4, venti: 5 },
  },
  cinnamon: { name: "cinnamon", cal: 0, sugar: 0 },
  berries: {
    name: "strawberry pieces",
    cal: { short: 10, tall: 12, grande: 15, venti: 20 },
    sugar: { short: 2, tall: 2, grande: 3, venti: 4 },
  },
  praline: {
    name: "praline crumbs",
    cal: { short: 10, tall: 15, grande: 20, venti: 25 },
    sugar: { short: 1, tall: 2, grande: 3, venti: 3 },
  },
  cookie: {
    name: "cookie crumble",
    cal: { short: 15, tall: 20, grande: 25, venti: 30 },
    sugar: { short: 2, tall: 3, grande: 4, venti: 5 },
  },
  mochaDrizzle: {
    name: "mocha drizzle",
    cal: { short: 10, tall: 15, grande: 20, venti: 25 },
    sugar: { short: 2, tall: 2, grande: 3, venti: 4 },
  },
  coldFoam: {
    name: "cold foam",
    icedOnly: true,
    cal: { iced: { tall: 40, grande: 50, venti: 70 }, hot: { short: 0, tall: 0, grande: 0, venti: 0 } },
    sugar: { iced: { tall: 3, grande: 4, venti: 6 }, hot: { short: 0, tall: 0, grande: 0, venti: 0 } },
  },
  lightColdFoam: {
    name: "light cold foam",
    icedOnly: true,
    cal: { iced: { tall: 20, grande: 25, venti: 35 }, hot: { short: 0, tall: 0, grande: 0, venti: 0 } },
    sugar: { iced: { tall: 1, grande: 2, venti: 3 }, hot: { short: 0, tall: 0, grande: 0, venti: 0 } },
  },
};

/**
 * Hardcoded Skinniest rules.
 * US Starbucks only carries sugar-free vanilla now (SF caramel / hazelnut /
 * cinnamon dolce / peppermint were discontinued). Sauces like mocha have no SF twin.
 */
const SKINNIEST = {
  milk: "almond",
  syrup: "sfVanilla", // only official SF syrup in US stores
};

function halfPumps(count) {
  return Math.max(count > 0 ? 1 : 0, Math.round(count / 2));
}

const MILK_OZ = {
  latte: {
    hot: { short: 5.57, tall: 8.85, grande: 10.49, venti: 13.77 },
    iced: { tall: 4.92, grande: 6.56, venti: 8.85 },
  },
  cappuccino: {
    hot: { short: 4.46, tall: 7.08, grande: 8.39, venti: 11.02 },
    iced: { tall: 3.94, grande: 5.25, venti: 7.08 },
  },
  chai: {
    hot: { short: 4.18, tall: 6.64, grande: 7.87, venti: 10.33 },
    iced: { tall: 3.69, grande: 4.92, venti: 6.64 },
  },
  macchiato: {
    hot: { short: 5.57, tall: 8.85, grande: 10.49, venti: 13.77 },
    iced: { tall: 8.85, grande: 10.49, venti: 12.5 },
  },
  splash: {
    hot: { short: 1, tall: 1, grande: 1.5, venti: 2 },
    iced: { tall: 1.5, grande: 1.5, venti: 2 },
  },
  frap: { iced: { tall: 4, grande: 5, venti: 6.5 } },
  pink: { iced: { tall: 4.5, grande: 6.5, venti: 8.5 } },
  eggnog: {
    hot: { short: 5.57, tall: 8.85, grande: 10.49, venti: 13.77 },
    iced: { tall: 4.92, grande: 6.56, venti: 8.85 },
  },
  none: {
    hot: { short: 0, tall: 0, grande: 0, venti: 0 },
    iced: { tall: 0, grande: 0, venti: 0, short: 0 },
  },
};

const ADD_MILK_OZ = {
  hot: { short: 1, tall: 1.5, grande: 2, venti: 2 },
  iced: { tall: 1.5, grande: 2, venti: 2.5 },
};

const PUMPS = {
  standard: {
    hot: { short: 2, tall: 3, grande: 4, venti: 5 },
    iced: { tall: 3, grande: 4, venti: 6 },
  },
  minusOne: {
    hot: { short: 1, tall: 2, grande: 3, venti: 4 },
    iced: { tall: 2, grande: 3, venti: 5 },
  },
  matcha: {
    hot: { short: 2, tall: 2, grande: 3, venti: 4 },
    iced: { tall: 2, grande: 3, venti: 4 },
  },
  shaken: {
    iced: { tall: 3, grande: 4, venti: 6 },
  },
  none: {
    hot: { short: 0, tall: 0, grande: 0, venti: 0 },
    iced: { tall: 0, grande: 0, venti: 0, short: 0 },
  },
};

const SHOTS = {
  latte: {
    hot: { short: 1, tall: 1, grande: 2, venti: 2 },
    iced: { tall: 1, grande: 2, venti: 3 },
  },
  americano: {
    hot: { short: 1, tall: 2, grande: 3, venti: 4 },
    iced: { tall: 2, grande: 3, venti: 4 },
  },
  shaken: { iced: { tall: 2, grande: 3, venti: 4 } },
  none: {
    hot: { short: 0, tall: 0, grande: 0, venti: 0 },
    iced: { tall: 0, grande: 0, venti: 0, short: 0 },
  },
};

const DRINKS = [
  {
    id: "vanilla-latte",
    name: "Vanilla Latte",
    orderName: "vanilla latte",
    temps: ["hot", "iced"],
    milkStyle: "latte",
    defaultMilk: "two",
    sweet: "vanilla",
    pumps: "standard",
    shots: "latte",
    toppings: ["whip", "drizzle"],
  },
  {
    id: "latte",
    name: "Caffè Latte",
    orderName: "caffe latte",
    temps: ["hot", "iced"],
    milkStyle: "latte",
    defaultMilk: "two",
    sweet: "none",
    pumps: "none",
    shots: "latte",
    toppings: ["whip"],
  },
  {
    id: "cappuccino",
    name: "Cappuccino",
    orderName: "cappuccino",
    temps: ["hot", "iced"],
    milkStyle: "cappuccino",
    defaultMilk: "two",
    sweet: "none",
    pumps: "none",
    shots: "latte",
    toppings: ["whip", "cinnamon"],
  },
  {
    id: "macchiato",
    name: "Caramel Macchiato",
    orderName: "caramel macchiato",
    temps: ["hot", "iced"],
    milkStyle: "macchiato",
    defaultMilk: "two",
    sweet: "vanilla",
    pumps: "minusOne",
    shots: "latte",
    toppings: ["drizzle", "whip"],
    defaultToppings: ["drizzle"],
  },
  {
    id: "mocha",
    name: "Caffè Mocha",
    orderName: "caffe mocha",
    temps: ["hot", "iced"],
    milkStyle: "latte",
    defaultMilk: "two",
    sweet: "mocha",
    pumps: "standard",
    shots: "latte",
    toppings: ["whip", "drizzle"],
    defaultToppings: ["whip"],
  },
  {
    id: "white-mocha",
    name: "White Chocolate Mocha",
    orderName: "white chocolate mocha",
    temps: ["hot", "iced"],
    milkStyle: "latte",
    defaultMilk: "two",
    sweet: "whiteMocha",
    pumps: "standard",
    shots: "latte",
    toppings: ["whip"],
    defaultToppings: ["whip"],
  },
  {
    id: "psl",
    name: "Pumpkin Spice Latte",
    orderName: "pumpkin spice latte",
    temps: ["hot", "iced"],
    milkStyle: "latte",
    defaultMilk: "two",
    sweet: "pumpkin",
    pumps: "standard",
    shots: "latte",
    toppings: ["whip", "cinnamon"],
    defaultToppings: ["whip", "cinnamon"],
  },
  {
    id: "peppermint-mocha",
    name: "Peppermint Mocha",
    orderName: "peppermint mocha",
    holiday: true,
    temps: ["hot", "iced"],
    milkStyle: "latte",
    defaultMilk: "two",
    sweet: "mocha",
    pumps: "standard",
    extraSweet: "peppermint",
    extraPumps: "standard",
    shots: "latte",
    toppings: ["whip", "mochaDrizzle"],
    defaultToppings: ["whip"],
  },
  {
    id: "peppermint-white-mocha",
    name: "Peppermint White Mocha",
    orderName: "peppermint white chocolate mocha",
    holiday: true,
    temps: ["hot", "iced"],
    milkStyle: "latte",
    defaultMilk: "two",
    sweet: "whiteMocha",
    pumps: "standard",
    extraSweet: "peppermint",
    extraPumps: "standard",
    shots: "latte",
    toppings: ["whip"],
    defaultToppings: ["whip"],
  },
  {
    id: "caramel-brulee",
    name: "Caramel Brulée Latte",
    orderName: "caramel brulee latte",
    holiday: true,
    temps: ["hot", "iced"],
    milkStyle: "latte",
    defaultMilk: "two",
    sweet: "caramelBrulee",
    pumps: "standard",
    shots: "latte",
    toppings: ["whip", "cookie"],
    defaultToppings: ["whip", "cookie"],
  },
  {
    id: "chestnut-praline",
    name: "Chestnut Praline Latte",
    orderName: "chestnut praline latte",
    holiday: true,
    temps: ["hot", "iced"],
    milkStyle: "latte",
    defaultMilk: "two",
    sweet: "chestnut",
    pumps: "standard",
    shots: "latte",
    toppings: ["whip", "praline"],
    defaultToppings: ["whip", "praline"],
  },
  {
    id: "sugar-cookie",
    name: "Sugar Cookie Latte",
    orderName: "sugar cookie almond milk latte",
    holiday: true,
    temps: ["hot", "iced"],
    milkStyle: "latte",
    defaultMilk: "almond",
    mayaMilk: "two",
    lightestMilk: "almond",
    sweet: "sugarCookie",
    pumps: "standard",
    shots: "latte",
    toppings: ["whip", "cookie"],
    defaultToppings: ["cookie"],
  },
  {
    id: "toasted-white-mocha",
    name: "Toasted White Mocha",
    orderName: "toasted white chocolate mocha",
    holiday: true,
    temps: ["hot", "iced"],
    milkStyle: "latte",
    defaultMilk: "two",
    sweet: "toastedWhite",
    pumps: "standard",
    shots: "latte",
    toppings: ["whip", "cookie"],
    defaultToppings: ["whip", "cookie"],
  },
  {
    id: "gingerbread",
    name: "Gingerbread Latte",
    orderName: "gingerbread latte",
    holiday: true,
    temps: ["hot", "iced"],
    milkStyle: "latte",
    defaultMilk: "two",
    sweet: "gingerbread",
    pumps: "standard",
    shots: "latte",
    toppings: ["whip", "cinnamon"],
    defaultToppings: ["whip"],
  },
  {
    id: "eggnog-latte",
    name: "Eggnog Latte",
    orderName: "eggnog latte",
    holiday: true,
    temps: ["hot", "iced"],
    milkStyle: "eggnog",
    defaultMilk: "eggnog",
    mayaMilk: "eggnog",
    lightestMilk: "almond",
    sweet: "none",
    pumps: "none",
    shots: "latte",
    toppings: ["whip", "cinnamon"],
    defaultToppings: ["whip", "cinnamon"],
  },
  {
    id: "peppermint-mocha-frap",
    name: "Peppermint Mocha Frappuccino",
    orderName: "peppermint mocha frappuccino",
    holiday: true,
    temps: ["iced"],
    milkStyle: "frap",
    defaultMilk: "whole",
    sweet: "mocha",
    pumps: "standard",
    extraSweet: "peppermint",
    extraPumps: "standard",
    shots: "none",
    toppings: ["whip", "mochaDrizzle"],
    defaultToppings: ["whip", "mochaDrizzle"],
    baseBySize: {
      tall: { cal: 120, sugar: 26 },
      grande: { cal: 155, sugar: 34 },
      venti: { cal: 200, sugar: 44 },
    },
  },
  {
    id: "shaken",
    name: "Brown Sugar Shaken Espresso",
    orderName: "brown sugar shaken espresso",
    temps: ["iced"],
    milkStyle: "splash",
    defaultMilk: "oat",
    sweet: "brownSugar",
    pumps: "shaken",
    shots: "shaken",
    toppings: ["cinnamon", "whip"],
    defaultToppings: ["cinnamon"],
  },
  {
    id: "chai",
    name: "Chai Latte",
    orderName: "chai latte",
    temps: ["hot", "iced"],
    milkStyle: "chai",
    defaultMilk: "two",
    sweet: "chai",
    pumps: "standard",
    shots: "none",
    toppings: ["whip"],
  },
  {
    id: "matcha",
    name: "Matcha Latte",
    orderName: "matcha latte",
    temps: ["hot", "iced"],
    milkStyle: "latte",
    defaultMilk: "two",
    sweet: "matcha",
    pumps: "matcha",
    shots: "none",
    toppings: ["whip"],
  },
  {
    id: "pink",
    name: "Pink Drink",
    orderName: "pink drink",
    temps: ["iced"],
    milkStyle: "pink",
    defaultMilk: "coconut",
    sweet: "none",
    pumps: "none",
    shots: "none",
    toppings: ["berries"],
    defaultToppings: ["berries"],
    lightestMilk: "none",
    baseBySize: {
      tall: { cal: 40, sugar: 8 },
      grande: { cal: 54, sugar: 11 },
      venti: { cal: 72, sugar: 15 },
    },
  },
  {
    id: "frap",
    name: "Caramel Frappuccino",
    orderName: "caramel frappuccino",
    temps: ["iced"],
    milkStyle: "frap",
    defaultMilk: "whole",
    sweet: "none",
    pumps: "none",
    shots: "none",
    toppings: ["whip", "drizzle"],
    defaultToppings: ["whip", "drizzle"],
    baseBySize: {
      tall: { cal: 130, sugar: 28 },
      grande: { cal: 167, sugar: 36 },
      venti: { cal: 220, sugar: 48 },
    },
  },
  {
    id: "coffee",
    name: "Coffee",
    orderName: "coffee",
    temps: ["hot", "iced"],
    toppings: [],
    variant: {
      hot: {
        orderName: "pike place",
        milkStyle: "none",
        defaultMilk: "none",
        sweet: "none",
        pumps: "none",
        shots: "none",
        base: { cal: 5, sugar: 0, protein: 0 },
      },
      iced: {
        orderName: "iced coffee",
        milkStyle: "none",
        defaultMilk: "none",
        sweet: "classic",
        pumps: "standard",
        shots: "none",
        lightestUnsweetened: true,
        base: { cal: 0, sugar: 0, protein: 0 },
      },
    },
  },
  {
    id: "americano",
    name: "Americano",
    orderName: "americano",
    temps: ["hot", "iced"],
    milkStyle: "none",
    defaultMilk: "none",
    sweet: "none",
    pumps: "none",
    shots: "americano",
    toppings: [],
  },
];

const PRESET_META = {
  cheat: { name: "Cheat day" },
  maya: { name: "Maya’s pick" },
  lightest: { name: "Skinniest" },
};

const state = {
  temp: "iced",
  drinkId: "vanilla-latte",
  size: "grande",
  preset: "maya",
  edits: { cheat: null, maya: null, lightest: null },
};

function blankEdits() {
  return { cheat: null, maya: null, lightest: null };
}

function drinkById(id) {
  return DRINKS.find((drink) => drink.id === id);
}

function lookup(table, key, temp, size) {
  const value = table[key]?.[temp]?.[size];
  if (value == null) throw new Error(`Missing ${key} ${temp} ${size}`);
  return value;
}

function variantOf(drink, temp) {
  return drink.variant?.[temp] || drink;
}

function buildSyrups(variant, drink, temp, size) {
  const listed = variant.syrups || drink.syrups;
  if (listed) {
    return listed
      .map((line) => ({
        id: line.id || line.sweet,
        pumps: lookup(PUMPS, line.pumps || "standard", temp, size),
      }))
      .filter((line) => line.id && line.id !== "none");
  }
  const lines = [];
  const sweetId = variant.sweet || drink.sweet || "none";
  const pumpsKey = variant.pumps || drink.pumps || "none";
  if (sweetId !== "none") {
    lines.push({ id: sweetId, pumps: lookup(PUMPS, pumpsKey, temp, size) });
  }
  const extraSweet = variant.extraSweet || drink.extraSweet;
  if (extraSweet && extraSweet !== "none") {
    lines.push({
      id: extraSweet,
      pumps: lookup(PUMPS, variant.extraPumps || drink.extraPumps || "standard", temp, size),
    });
  }
  return lines;
}

function cheatSpec(drink, temp, size) {
  const variant = variantOf(drink, temp);
  const milkStyle = variant.milkStyle || drink.milkStyle || "none";
  const shotsKey = variant.shots || drink.shots || "none";
  const milkId = variant.defaultMilk || drink.defaultMilk || "none";
  const base = (variant.baseBySize || drink.baseBySize)?.[size] || variant.base || drink.base || { cal: 0, sugar: 0, protein: 0 };
  const toppingIds = variant.toppings || drink.toppings || [];
  const defaults = new Set(variant.defaultToppings || drink.defaultToppings || []);
  const toppings = {};
  toppingIds.forEach((id) => {
    toppings[id] = defaults.has(id);
  });
  const keepMilk = variant.mayaMilk || drink.mayaMilk || (milkId === "eggnog" ? "eggnog" : "two");
  const shots = lookup(SHOTS, shotsKey, temp, size);
  return {
    size,
    temp,
    orderName: variant.orderName || drink.orderName || drink.name,
    milkId,
    milkOz: lookup(MILK_OZ, milkStyle, temp, size),
    syrups: buildSyrups(variant, drink, temp, size),
    shots,
    blonde: false,
    canBlonde: shots > 0,
    baseCal: base.cal || 0,
    baseSugar: base.sugar || 0,
    baseProtein: base.protein || 0,
    toppings,
    toppingIds,
    mayaMilk: keepMilk,
    lightestMilk: variant.lightestMilk || drink.lightestMilk || "almond",
    lightestUnsweetened: Boolean(variant.lightestUnsweetened || drink.lightestUnsweetened),
  };
}

function slimMayaSyrup(line) {
  const sweet = SWEETS[line.id] || SWEETS.none;
  if (!line.id || line.pumps <= 0) return null;
  if (sweet.sfClose) return { id: sweet.sfClose, pumps: halfPumps(line.pumps) };
  return { id: line.id, pumps: halfPumps(line.pumps) };
}

function skinniestSyrupLines(line) {
  const sweet = SWEETS[line.id] || SWEETS.none;
  if (!line.id || line.pumps <= 0) return [];
  // Real SF twin (vanilla / classic → full swap to SF vanilla at half pumps).
  if (sweet.sfClose) return [{ id: sweet.sfClose, pumps: halfPumps(line.pumps) }];
  // No SF twin — keep 1 pump of the real flavor, fill the rest with SF vanilla.
  if (sweet.identity || sweet.holiday || sweet.swappable) {
    const keep = Math.min(1, line.pumps);
    const fill = Math.max(0, line.pumps - keep);
    const lines = [{ id: line.id, pumps: keep }];
    if (fill > 0) lines.push({ id: SKINNIEST.syrup, pumps: fill });
    return lines;
  }
  return [];
}

function applySkinniest(cheat) {
  const next = JSON.parse(JSON.stringify(cheat));
  // Milk: almond is the hardcoded lowest-cal option (unless drink is no-milk).
  if (next.lightestMilk === "none" || next.milkOz <= 0) {
    next.milkId = "none";
    next.milkOz = 0;
  } else {
    next.milkId = SKINNIEST.milk;
  }
  // Syrups: SF swap when it exists; else 1 pump real + SF vanilla for the missing pumps.
  if (next.lightestUnsweetened) {
    next.syrups = [];
  } else {
    const lines = next.syrups.flatMap(skinniestSyrupLines);
    const merged = [];
    lines.forEach((line) => {
      if (line.id === SKINNIEST.syrup) {
        const existing = merged.find((row) => row.id === SKINNIEST.syrup);
        if (existing) {
          existing.pumps += line.pumps;
          return;
        }
      }
      merged.push({ id: line.id, pumps: line.pumps });
    });
    next.syrups = merged;
  }
  // Toppings: drop anything with calories; keep 0-cal (e.g. cinnamon).
  Object.keys(next.toppings).forEach((id) => {
    if (amount(TOPPINGS[id].cal || 0, next.temp, next.size) > 0) next.toppings[id] = false;
  });
  return next;
}

function applyPreset(preset, cheat) {
  const next = JSON.parse(JSON.stringify(cheat));
  if (preset === "cheat") return next;
  if (preset === "lightest") return applySkinniest(cheat);

  if (next.milkOz > 0) next.milkId = next.mayaMilk || "two";
  if (next.canBlonde) next.blonde = true;
  next.syrups = next.syrups.map(slimMayaSyrup).filter(Boolean);
  const recipeHasColdFoam = Boolean(cheat.toppings.coldFoam || cheat.toppings.lightColdFoam);
  Object.keys(next.toppings).forEach((id) => {
    // Keep 0-cal toppings from the recipe (cinnamon); drop caloric ones.
    if (amount(TOPPINGS[id].cal || 0, next.temp, next.size) > 0) next.toppings[id] = false;
  });
  // Light cold foam only when the menu drink already includes cold foam.
  if (recipeHasColdFoam && next.temp === "iced") {
    if (!next.toppingIds.includes("lightColdFoam")) next.toppingIds = [...next.toppingIds, "lightColdFoam"];
    if (!next.toppingIds.includes("coldFoam")) next.toppingIds = [...next.toppingIds, "coldFoam"];
    next.toppings.lightColdFoam = true;
    next.toppings.coldFoam = false;
  } else {
    next.toppings.lightColdFoam = false;
    next.toppings.coldFoam = false;
  }
  return next;
}

function specFor(preset) {
  const cheat = cheatSpec(drinkById(state.drinkId), state.temp, state.size);
  const base = applyPreset(preset, cheat);
  const edit = state.edits[preset];
  if (!edit) return base;
  const next = JSON.parse(JSON.stringify(base));
  next.milkId = edit.milkId;
  next.syrups = (edit.syrups || []).map((line) => ({ id: line.id, pumps: line.pumps }));
  next.blonde = edit.blonde ?? next.blonde;
  next.toppings = { ...base.toppings, ...edit.toppings };
  if (next.toppings.lightColdFoam && next.toppings.coldFoam) next.toppings.coldFoam = false;
  if (next.milkId === "none") next.milkOz = 0;
  else if (cheat.milkOz === 0) next.milkOz = ADD_MILK_OZ[state.temp][state.size] || 2;
  else next.milkOz = cheat.milkOz;
  return next;
}

function amount(value, temp, size) {
  if (typeof value === "number") return value;
  if (value[temp] && typeof value[temp] === "object") return value[temp][size] || 0;
  return value[size] || 0;
}

function nutrition(spec) {
  const milk = MILKS[spec.milkId];
  const oz = spec.milkId === "none" ? 0 : spec.milkOz;
  let cal = spec.baseCal + spec.shots * 5 + milk.cal * oz;
  let protein = spec.baseProtein + milk.protein * oz;
  let sugar = spec.baseSugar + milk.sugar * oz;
  spec.syrups.forEach((line) => {
    const sweet = SWEETS[line.id] || SWEETS.none;
    cal += sweet.cal * line.pumps;
    sugar += (sweet.sugar || 0) * line.pumps;
  });
  spec.toppingIds.forEach((id) => {
    if (!spec.toppings[id]) return;
    const topping = TOPPINGS[id];
    cal += amount(topping.cal, spec.temp, spec.size);
    sugar += amount(topping.sugar || 0, spec.temp, spec.size);
    protein += topping.protein || 0;
  });
  return { cal: Math.round(cal), protein: Math.round(protein), sugar: Math.round(sugar) };
}

function plural(count, unit) {
  return `${count} ${count === 1 ? unit.replace(/s$/, "") : unit}`;
}

function orderScript(spec, cheat) {
  const sizeName = spec.size[0].toUpperCase() + spec.size.slice(1);
  const alreadyIced = /^iced /i.test(spec.orderName);
  const tempWord = spec.temp === "hot" ? "hot " : alreadyIced ? "" : "iced ";
  const parts = [`${sizeName} ${tempWord}${spec.orderName}`];

  if (spec.blonde) parts.push("blonde espresso");

  if (spec.milkId === "none") {
    if (cheat.milkOz > 0 && cheat.milkId !== "none") parts.push(`no ${MILKS[cheat.milkId].name}`);
  } else parts.push(`with ${MILKS[spec.milkId].name}`);

  const matchedCheat = (line) =>
    cheat.syrups.find((source) => source.id === line.id || SWEETS[source.id]?.sfClose === line.id);
  const syrupsAreHalfSweet =
    spec.syrups.length > 0 &&
    spec.syrups.every((line) => {
      const source = matchedCheat(line);
      return source && source.pumps > 0 && line.pumps === halfPumps(source.pumps);
    });

  if (syrupsAreHalfSweet) {
    parts.push("half sweet");
    const swappedSf = spec.syrups.some((line) => {
      const source = matchedCheat(line);
      return source && source.id !== line.id && (SWEETS[line.id]?.cal || 0) === 0;
    });
    if (swappedSf) parts.push("sugar-free syrup");
  } else {
    spec.syrups.forEach((line) => {
      const sweet = SWEETS[line.id];
      parts.push(plural(line.pumps, sweet.unit || "pumps") + " " + sweet.name);
    });
  }
  cheat.syrups.forEach((line) => {
    if (!spec.syrups.some((current) => current.id === line.id || SWEETS[line.id]?.sfClose === current.id)) {
      parts.push(`no ${SWEETS[line.id].name}`);
    }
  });

  const withTops = spec.toppingIds.filter((id) => spec.toppings[id]).map((id) => TOPPINGS[id].name);
  const without = spec.toppingIds
    .filter((id) => cheat.toppings[id] && !spec.toppings[id])
    .map((id) => TOPPINGS[id].name);
  if (withTops.length) parts.push(`with ${withTops.join(" and ")}`);
  without.forEach((name) => parts.push(`no ${name}`));
  return parts.join(", ");
}

function sweetShortName(id) {
  if (id === "sfVanilla") return "SF vanilla";
  return (SWEETS[id]?.name || id).replace(/ syrup$| sauce$| concentrate$/, "");
}

function chipList(spec, cheat) {
  const chips = [];
  if (spec.blonde) chips.push("Blonde espresso");
  if (spec.milkId !== cheat.milkId) chips.push(MILKS[spec.milkId].name === "no milk" ? "No milk" : MILKS[spec.milkId].name);
  else if (state.preset === "maya" && spec.milkId === "two" && spec.milkOz > 0) chips.push("Keeps 2% milk");

  const cheatMap = new Map(cheat.syrups.map((line) => [line.id, line.pumps]));
  const realLines = spec.syrups.filter((line) => line.id !== "sfVanilla");
  const sfPumps = spec.syrups.filter((line) => line.id === "sfVanilla").reduce((sum, line) => sum + line.pumps, 0);
  const skinnyFill =
    sfPumps > 0 &&
    realLines.length > 0 &&
    realLines.every((line) => {
      const source = cheat.syrups.find((row) => row.id === line.id);
      return source && line.pumps === 1 && source.pumps > 1;
    });

  if (skinnyFill) {
    realLines.forEach((line) => {
      chips.push(`${plural(line.pumps, SWEETS[line.id].unit || "pumps")} ${sweetShortName(line.id)}`);
    });
    chips.push(`${plural(sfPumps, "pumps")} SF vanilla`);
  } else {
    let halfSweet = false;
    let sugarFree = false;
    let customPumps = false;
    spec.syrups.forEach((line) => {
      const sourceId = [...cheatMap.keys()].find((id) => id === line.id || SWEETS[id]?.sfClose === line.id);
      const sourcePumps = sourceId != null ? cheatMap.get(sourceId) : null;
      if (sourceId == null) {
        chips.push(`Add ${plural(line.pumps, SWEETS[line.id].unit || "pumps")} ${sweetShortName(line.id)}`);
        return;
      }
      if (sourceId !== line.id && SWEETS[line.id]?.cal === 0) sugarFree = true;
      else if (sourceId !== line.id) chips.push(SWEETS[line.id].name);
      if (line.pumps !== sourcePumps) {
        if (line.pumps === halfPumps(sourcePumps) && sourcePumps > 0) halfSweet = true;
        else customPumps = true;
      }
    });
    if (halfSweet) chips.push("Half sweet");
    else if (customPumps) {
      const total = spec.syrups.reduce((sum, line) => sum + line.pumps, 0);
      chips.push(`${total} pumps`);
    }
    if (sugarFree) chips.push("Sugar-free");
    if (spec.syrups.length > 1 && !sugarFree) chips.push("Syrup mix");
  }
  cheat.syrups.forEach((line) => {
    if (!spec.syrups.some((current) => current.id === line.id || SWEETS[line.id]?.sfClose === current.id)) {
      chips.push(`No ${SWEETS[line.id].name}`);
    }
  });

  spec.toppingIds.forEach((id) => {
    const name = TOPPINGS[id].name;
    if (cheat.toppings[id] && !spec.toppings[id]) chips.push(`No ${name}`);
    if (!cheat.toppings[id] && spec.toppings[id]) chips.push(`Add ${name}`);
  });

  if (!chips.length) chips.push("Menu recipe");
  return chips;
}

const CUP_TOPPING_ORDER = [
  "whip",
  "coldFoam",
  "lightColdFoam",
  "drizzle",
  "mochaDrizzle",
  "cookie",
  "praline",
  "berries",
  "cinnamon",
];

const CUP_SWATCH = {
  espresso: "#2a160e",
  milk: "#c99562",
  syrup: "#b88855",
  ice: "#c7dde8",
  foam: "#f7efe4",
  whip: "#fff8f0",
  base: "#8a3f2a",
  drizzle: "#c47a2c",
  mochaDrizzle: "#4a2c1a",
  cookie: "#b08968",
  praline: "#a67c52",
  berries: "#d45a6a",
  cinnamon: "#c4a484",
};

function cupKind(id) {
  if (id === "whip") return "whip";
  if (id === "coldFoam" || id === "lightColdFoam") return "foam";
  if (id === "ice") return "ice";
  if (id === "espresso") return "espresso";
  if (id === "milk") return "milk";
  if (id === "base") return "base";
  if (id.startsWith("syrup:")) return "syrup";
  return "topping";
}

function buildCupLayers(spec) {
  const layers = [];
  CUP_TOPPING_ORDER.forEach((id) => {
    if (!spec.toppings[id]) return;
    const topping = TOPPINGS[id];
    if (topping.icedOnly && spec.temp !== "iced") return;
    layers.push({
      id,
      kind: cupKind(id),
      name: title(TOPPINGS[id].name),
      cal: Math.round(amount(topping.cal || 0, spec.temp, spec.size)),
      swatch: CUP_SWATCH[id] || CUP_SWATCH.foam,
    });
  });
  if (spec.temp === "iced") {
    layers.push({ id: "ice", kind: "ice", name: "Ice", cal: 0, swatch: CUP_SWATCH.ice });
  }
  if (spec.milkId !== "none" && spec.milkOz > 0) {
    const milk = MILKS[spec.milkId];
    layers.push({
      id: "milk",
      kind: "milk",
      name: title(milk.name),
      cal: Math.round(milk.cal * spec.milkOz),
      swatch: CUP_SWATCH.milk,
    });
  }
  spec.syrups.forEach((line, index) => {
    const sweet = SWEETS[line.id] || SWEETS.none;
    layers.push({
      id: `syrup:${line.id}:${index}`,
      kind: "syrup",
      name: `${plural(line.pumps, sweet.unit || "pumps")} ${sweetShortName(line.id)}`,
      cal: Math.round((sweet.cal || 0) * line.pumps),
      swatch: CUP_SWATCH.syrup,
    });
  });
  if (spec.shots > 0) {
    layers.push({
      id: "espresso",
      kind: "espresso",
      name: spec.blonde ? `Blonde espresso (${spec.shots})` : `Espresso (${spec.shots})`,
      cal: Math.round(spec.shots * 5),
      swatch: CUP_SWATCH.espresso,
    });
  }
  if (spec.baseCal > 0) {
    layers.push({
      id: "base",
      kind: "base",
      name: "Drink base",
      cal: Math.round(spec.baseCal),
      swatch: CUP_SWATCH.base,
    });
  }
  return layers;
}

function cupHeights(layers, temp) {
  const minH = 16;
  const iceH = 52;
  const budget = temp === "hot" ? 145 : 210;
  const flexible = layers.filter((layer) => layer.kind !== "ice");
  const weight = (layer) => Math.max(layer.cal, layer.kind === "syrup" ? 8 : 12);
  const totalWeight = flexible.reduce((sum, layer) => sum + weight(layer), 0) || 1;
  const iceCount = layers.length - flexible.length;
  const flexBudget = Math.max(temp === "hot" ? 110 : 120, budget - iceCount * iceH);
  return layers.map((layer) => {
    if (layer.kind === "ice") return iceH;
    return Math.max(minH, Math.round((weight(layer) / totalWeight) * flexBudget));
  });
}

function svgEl(name, attrs) {
  const node = document.createElementNS("http://www.w3.org/2000/svg", name);
  Object.entries(attrs || {}).forEach(([key, value]) => node.setAttribute(key, String(value)));
  return node;
}

function drawCupChrome(temp) {
  const back = document.querySelector("#cup-back");
  const front = document.querySelector("#cup-front");
  if (!back || !front) return;
  back.replaceChildren();
  front.replaceChildren();
  if (temp === "hot") {
    // Short wide paper hot cup. No handle.
    const outer = "M62 96h136l12 160H50z";
    // Soft ground + hard contact shadow so the cup sits, not floats.
    back.appendChild(svgEl("ellipse", { cx: "130", cy: "268", rx: "86", ry: "14", fill: "rgba(26,23,28,0.06)" }));
    back.appendChild(svgEl("ellipse", { cx: "130", cy: "260", rx: "64", ry: "7", fill: "rgba(26,23,28,0.14)" }));
    back.appendChild(svgEl("path", { d: outer, fill: "#f6efe7" }));
    // Flat base lip touching the contact shadow.
    back.appendChild(svgEl("ellipse", { cx: "130", cy: "256", rx: "56", ry: "6", fill: "#e8ddd2" }));
    back.appendChild(svgEl("ellipse", { cx: "130", cy: "96", rx: "68", ry: "9", fill: "#fffaf5" }));
    back.appendChild(svgEl("ellipse", { cx: "130", cy: "98", rx: "54", ry: "6", fill: "#b88852" }));
    front.appendChild(svgEl("path", { d: "M50 96l12 160h16L72 96z", fill: "#efe4d8" }));
    front.appendChild(svgEl("path", { d: "M198 96l-12 160h16L210 96z", fill: "#e7dccf" }));
    front.appendChild(svgEl("path", { d: outer, fill: "none", stroke: "#b9aa9a", "stroke-width": "2.2" }));
    return;
  }
  const iced = "M72 58h116l10 232c0 8-28 14-68 14s-68-6-68-14z";
  back.appendChild(svgEl("ellipse", { cx: "130", cy: "312", rx: "78", ry: "12", fill: "rgba(26,23,28,0.06)" }));
  back.appendChild(svgEl("ellipse", { cx: "130", cy: "304", rx: "58", ry: "7", fill: "rgba(26,23,28,0.14)" }));
  back.appendChild(svgEl("path", { d: iced, fill: "#d7e2e6", opacity: "0.35" }));
  back.appendChild(svgEl("path", { d: iced, fill: "url(#cup-plastic)" }));
  // Open clear-cup rim — no lid or straw.
  back.appendChild(
    svgEl("ellipse", {
      cx: "130",
      cy: "58",
      rx: "58",
      ry: "7",
      fill: "#eef4f6",
      opacity: "0.55",
    })
  );
  front.appendChild(
    svgEl("path", {
      d: iced,
      fill: "none",
      stroke: "#6d7a80",
      "stroke-width": "2",
      opacity: "0.55",
    })
  );
  front.appendChild(
    svgEl("path", {
      d: "M84 78c6 50 7 120 4 180",
      fill: "none",
      stroke: "#ffffff",
      "stroke-width": "5",
      opacity: "0.35",
      "stroke-linecap": "round",
    })
  );
}

function drawCupLayerVisual(layer, y, height, temp, group) {
  const g = svgEl("g", { class: "cup-layer-visual", "data-id": layer.id });
  g.setAttribute("clip-path", temp === "hot" ? "url(#cup-clip-hot)" : "url(#cup-clip-iced)");

  if (layer.kind === "espresso") {
    g.appendChild(svgEl("rect", { x: "70", y: String(y), width: "120", height: String(height), fill: "url(#cup-espresso)" }));
    g.appendChild(svgEl("ellipse", { cx: "130", cy: String(y + 4), rx: "54", ry: "5", fill: "#7a5230", opacity: "0.55" }));
  } else if (layer.kind === "syrup") {
    g.appendChild(svgEl("rect", { x: "70", y: String(y), width: "120", height: String(height), fill: "url(#cup-syrup)" }));
    g.appendChild(
      svgEl("path", {
        d: `M90 ${y + 4}c12 6 20 -4 34 2s24 8 40 0`,
        fill: "none",
        stroke: "#6b3d1f",
        "stroke-width": "2",
        opacity: "0.35",
      })
    );
  } else if (layer.kind === "milk") {
    g.appendChild(
      svgEl("rect", {
        x: "70",
        y: String(y),
        width: "120",
        height: String(height),
        fill: temp === "hot" ? "url(#cup-latte)" : "url(#cup-latte-iced)",
      })
    );
    g.appendChild(
      svgEl("path", {
        d: `M95 ${y + height * 0.35}c18 10 28 -8 50 4s30 12 48 -2`,
        fill: "none",
        stroke: "#f0d3b0",
        "stroke-width": "8",
        opacity: "0.22",
        "stroke-linecap": "round",
      })
    );
  } else if (layer.kind === "base") {
    g.appendChild(svgEl("rect", { x: "70", y: String(y), width: "120", height: String(height), fill: "url(#cup-base)" }));
  } else if (layer.kind === "ice") {
    g.appendChild(svgEl("rect", { x: "70", y: String(y), width: "120", height: String(height), fill: "#9eb9c6", opacity: "0.28" }));
    [
      [88, y + 10, 28, 22],
      [118, y + 18, 26, 20],
      [146, y + 8, 30, 24],
      [100, y + 32, 24, 18],
      [132, y + 36, 28, 16],
    ].forEach(([x, iy, w, h]) => {
      if (iy + h > y + height) return;
      g.appendChild(
        svgEl("rect", {
          x: String(x),
          y: String(iy),
          width: String(w),
          height: String(h),
          rx: "3",
          fill: "url(#cup-ice)",
          stroke: "#ffffff",
          "stroke-opacity": "0.45",
          "stroke-width": "1",
        })
      );
    });
  } else if (layer.kind === "foam") {
    g.appendChild(svgEl("rect", { x: "70", y: String(y), width: "120", height: String(height), fill: "url(#cup-foam)" }));
    for (let i = 0; i < 7; i += 1) {
      g.appendChild(
        svgEl("circle", {
          cx: String(86 + i * 14),
          cy: String(y + 10 + (i % 2) * 6),
          r: String(4 + (i % 3)),
          fill: "#ffffff",
          opacity: "0.55",
        })
      );
    }
    g.appendChild(svgEl("ellipse", { cx: "130", cy: String(y + 2), rx: "54", ry: "6", fill: "#fffefb" }));
  } else if (layer.kind === "whip") {
    g.appendChild(
      svgEl("path", {
        d: `M78 ${y + height}c8 -28 22 -40 36 -40s20 18 28 18 14 -20 30 -18 28 20 36 38c-20 6 -48 10 -66 10s-48 -4 -64 -8z`,
        fill: "url(#cup-whip)",
      })
    );
    g.appendChild(
      svgEl("path", {
        d: `M100 ${y + 18}c8 -10 18 -12 28 -4`,
        fill: "none",
        stroke: "#ffffff",
        "stroke-width": "4",
        opacity: "0.7",
        "stroke-linecap": "round",
      })
    );
  } else {
    g.appendChild(svgEl("rect", { x: "70", y: String(y), width: "120", height: String(Math.min(height, 22)), fill: layer.swatch, opacity: "0.9" }));
  }

  const hit = svgEl("rect", {
    class: "cup-hit",
    "data-id": layer.id,
    x: "70",
    y: String(y),
    width: "120",
    height: String(height),
    fill: "#ffffff",
    opacity: "0.001",
    tabindex: "0",
    role: "button",
    "aria-label": `${layer.name}, ${layer.cal} calories`,
  });
  g.appendChild(hit);
  group.appendChild(g);
  return hit;
}

function paintCup(spec, totalCal) {
  const section = document.querySelector("#cup-section");
  const layersG = document.querySelector("#cup-layers");
  const legend = document.querySelector("#cup-legend");
  if (!section || !layersG || !legend) return;

  const layers = buildCupLayers(spec);
  const heights = cupHeights(layers, spec.temp);
  const drink = drinkById(state.drinkId);
  const presetName = PRESET_META[state.preset].name;
  document.querySelector("#cup-lede").textContent =
    `${presetName} · ${drink?.name || "Drink"} · ${title(spec.size)} · hover a layer for calories`;

  drawCupChrome(spec.temp);
  layersG.replaceChildren();
  legend.replaceChildren();

  let activeId = null;
  const setPanel = (layer) => {
    if (!layer) {
      document.querySelector("#cup-kicker").textContent = "Total estimate";
      document.querySelector("#cup-cal").textContent = String(totalCal);
      document.querySelector("#cup-name").textContent = "All layers";
      document.querySelector("#cup-note").textContent =
        layers.length ? "Breakdown matches the selected build above." : "Nothing to layer for this drink yet.";
      section.classList.remove("is-dim");
      layersG.querySelectorAll(".cup-layer-visual").forEach((node) => node.classList.remove("is-active"));
      return;
    }
    document.querySelector("#cup-kicker").textContent = "Layer";
    document.querySelector("#cup-cal").textContent = String(layer.cal);
    document.querySelector("#cup-name").textContent = layer.name;
    document.querySelector("#cup-note").textContent =
      layer.cal === 0
        ? "Adds texture or sweetness without calories in this estimate."
        : `About ${layer.cal} of this drink’s estimated calories.`;
    section.classList.add("is-dim");
    layersG.querySelectorAll(".cup-layer-visual").forEach((node) => {
      node.classList.toggle("is-active", node.getAttribute("data-id") === layer.id);
    });
  };

  const bind = (node, layer) => {
    const activate = () => {
      activeId = layer.id;
      setPanel(layer);
    };
    const clear = () => {
      if (activeId === layer.id && document.activeElement !== node) {
        activeId = null;
        setPanel(null);
      }
    };
    node.addEventListener("mouseenter", activate);
    node.addEventListener("focus", activate);
    node.addEventListener("mouseleave", clear);
    node.addEventListener("blur", () => {
      if (activeId === layer.id) {
        activeId = null;
        setPanel(null);
      }
    });
  };

  const bottom = spec.temp === "hot" ? 250 : 300;
  let y = bottom;
  layers
    .slice()
    .reverse()
    .forEach((layer, index) => {
      const height = heights[layers.length - 1 - index];
      y -= height;
      const hit = drawCupLayerVisual(layer, y, height, spec.temp, layersG);
      bind(hit, layer);
    });

  layers.forEach((layer) => {
    const li = document.createElement("li");
    const button = document.createElement("button");
    button.type = "button";
    button.setAttribute("aria-label", `${layer.name}, ${layer.cal} calories`);
    button.innerHTML = `<span class="cup-swatch" style="background:${layer.swatch}"></span><span>${layer.name}</span><span class="cup-legend-cal">${layer.cal} cal</span>`;
    bind(button, layer);
    li.appendChild(button);
    legend.appendChild(li);
  });

  setPanel(null);
}

function insight(preset, current, cheatCal, all, spec) {
  if (all.cheat.cal === all.maya.cal && all.maya.cal === all.lightest.cal) {
    return "This one is already light. The three builds match until you change it.";
  }
  const saved = cheatCal - current.cal;
  if (preset === "cheat") return "The regular build, before any swaps.";
  if (saved > 8) return `${saved} fewer calories than the menu drink, and you can still order it by name.`;
  if (saved < -8) return `${Math.abs(saved)} more calories than the menu drink. You keep the richer milk, and the protein that comes with it.`;
  return "Almost the same calories as the menu drink. The taste changes more than the number.";
}

function assert(condition, message) {
  if (!condition) throw new Error(message);
}

function selfCheck() {
  const run = (temp, id, size) => {
    state.temp = temp;
    state.drinkId = id;
    state.size = size;
    state.edits = blankEdits();
    return {
      cheat: nutrition(specFor("cheat")),
      maya: nutrition(specFor("maya")),
      lightest: nutrition(specFor("lightest")),
      mayaSpec: specFor("maya"),
      lightSpec: specFor("lightest"),
    };
  };

  let result = run("iced", "vanilla-latte", "grande");
  assert(result.cheat.cal === 190, `iced vanilla cheat ${result.cheat.cal}`);
  assert(result.maya.cal === 110, `iced vanilla maya ${result.maya.cal}`);
  assert(result.lightest.cal === 60, `iced vanilla light ${result.lightest.cal}`);
  assert(result.mayaSpec.milkId === "two" && result.mayaSpec.syrups[0]?.id === "sfVanilla" && result.mayaSpec.syrups[0]?.pumps === 2, "maya SF half sweet");
  assert(result.mayaSpec.blonde && !result.mayaSpec.toppings.lightColdFoam, "maya no foam unless recipe has it");
  assert(result.lightSpec.milkId === "almond" && result.lightSpec.syrups[0]?.id === "sfVanilla", "lightest milk is almond");

  result = run("hot", "vanilla-latte", "grande");
  assert(result.cheat.cal === 250, `hot vanilla ${result.cheat.cal}`);
  assert(result.maya.cal === 170, `hot vanilla maya ${result.maya.cal}`);
  assert(result.mayaSpec.syrups[0]?.pumps === 2 && result.mayaSpec.blonde && !result.mayaSpec.toppings.lightColdFoam, "hot maya no foam");

  result = run("hot", "mocha", "grande");
  assert(result.cheat.cal === 370, `hot mocha ${result.cheat.cal}`);
  assert(result.cheat.cal > result.maya.cal && result.maya.cal > result.lightest.cal, "mocha spread");
  assert(result.mayaSpec.syrups[0]?.pumps === 2, "maya mocha half");
  assert(result.lightSpec.milkId === "almond", "skinniest milk is almond");
  assert(result.lightSpec.syrups.some((line) => line.id === "mocha" && line.pumps === 1), "skinniest keeps 1 mocha");
  assert(result.lightSpec.syrups.some((line) => line.id === "sfVanilla" && line.pumps === 3), "skinniest fills missing mocha pumps with SF");
  assert(!result.lightSpec.toppings.whip, "skinniest drops whip");
  assert(!result.mayaSpec.toppings.whip, "maya drops whip");

  result = run("iced", "macchiato", "grande");
  assert(result.cheat.cal === 250, `iced macchiato ${result.cheat.cal}`);
  assert(!result.mayaSpec.toppings.drizzle && result.mayaSpec.syrups[0]?.id === "sfVanilla" && result.mayaSpec.syrups[0]?.pumps === 2, "maya macchiato");

  result = run("hot", "chai", "grande");
  assert(result.cheat.cal === 240, `chai ${result.cheat.cal}`);

  result = run("hot", "psl", "grande");
  assert(result.cheat.cal === 390, `psl ${result.cheat.cal}`);
  assert(result.lightSpec.toppings.cinnamon && !result.lightSpec.toppings.whip, "skinniest keeps 0-cal cinnamon");
  assert(result.mayaSpec.toppings.cinnamon && !result.mayaSpec.toppings.whip, "maya keeps 0-cal cinnamon");

  result = run("hot", "gingerbread", "grande");
  state.preset = "lightest";
  const gingerChips = chipList(result.lightSpec, specFor("cheat"));
  assert(gingerChips.includes("1 pump gingerbread"), `gingerbread chip real ${gingerChips}`);
  assert(gingerChips.includes("3 pumps SF vanilla"), `gingerbread chip SF ${gingerChips}`);
  assert(!gingerChips.includes("Syrup mix") && !gingerChips.some((chip) => chip.startsWith("Add ")), "no syrup-mix noise");

  result = run("hot", "peppermint-mocha", "grande");
  assert(result.cheat.cal > result.maya.cal && result.maya.cal > result.lightest.cal, "peppermint spread");
  assert(result.mayaSpec.syrups.length === 2, "peppermint mix");
  assert(result.mayaSpec.syrups.every((line) => line.pumps === 2), "peppermint half sweet");
  assert(result.mayaSpec.syrups.some((line) => line.id === "peppermint"), "keeps peppermint — no SF holiday swap");
  assert(result.lightSpec.syrups.some((line) => line.id === "mocha" && line.pumps === 1), "skinniest 1 mocha");
  assert(result.lightSpec.syrups.some((line) => line.id === "peppermint" && line.pumps === 1), "skinniest 1 peppermint");
  assert(result.lightSpec.syrups.some((line) => line.id === "sfVanilla" && line.pumps === 6), "skinniest SF fills both peppermint lines");

  result = run("iced", "coffee", "grande");
  assert(result.cheat.cal === 80, `iced coffee ${result.cheat.cal}`);
  assert(result.maya.cal === 0 && result.lightest.cal === 0, "iced coffee swaps");
  assert(result.mayaSpec.syrups[0]?.id === "sfVanilla" && result.mayaSpec.syrups[0]?.pumps === 2, "coffee SF half sweet");
  assert(result.lightSpec.syrups.length === 0, "coffee lightest unsweetened");

  result = run("iced", "pink", "grande");
  assert(result.maya.cal > result.cheat.cal, `pink maya should cost more (${result.maya.cal} vs ${result.cheat.cal})`);
  assert(result.lightest.cal < result.cheat.cal, "pink lightest");

  state.edits.maya = {
    milkId: "almond",
    syrups: [{ id: "vanilla", pumps: 1 }, { id: "peppermint", pumps: 1 }],
    blonde: true,
    toppings: {},
  };
  const light = nutrition(specFor("lightest"));
  const maya = nutrition(specFor("maya"));
  assert(light.cal === result.lightest.cal, "edits stay on their build");
  assert(maya.cal !== result.maya.cal, "maya edit changes maya");

  const script = orderScript(specFor("maya"), specFor("cheat"));
  assert(script.includes("almond") && script.includes("peppermint"), script);
  console.log("self-check ok");
}

if (typeof document === "undefined") {
  selfCheck();
} else {
  init();
}

function init() {
  const drinkTrigger = document.querySelector("#drink-trigger");
  const drinkMenu = document.querySelector("#drink-menu");
  const drinkValue = document.querySelector("#drink-value");
  const milkSelect = document.querySelector("#milk");
  const syrupsBox = document.querySelector("#syrups");
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let toppingKey = "";
  let syrupKey = "";
  const displayed = new Map();
  const syrupOptionsHtml = SWEET_OPTIONS.map((id) => `<option value="${id}">${labelSweet(id)}</option>`).join("");

  milkSelect.innerHTML = MILK_OPTIONS.map((id) => `<option value="${id}">${labelMilk(id)}</option>`).join("");

  document.querySelector("#temp").addEventListener("click", (event) => {
    const button = event.target.closest("[data-temp]");
    if (!button) return;
    state.temp = button.dataset.temp;
    if (state.size === "short") state.size = "tall";
    const available = DRINKS.filter((drink) => drink.temps.includes(state.temp));
    if (!available.some((drink) => drink.id === state.drinkId)) state.drinkId = "vanilla-latte";
    closeDrinkMenu();
    commit({ resetEdits: true, fillDrinks: true, switching: true });
  });

  drinkTrigger.addEventListener("click", () => {
    if (drinkTrigger.getAttribute("aria-expanded") === "true") closeDrinkMenu();
    else openDrinkMenu();
  });
  drinkMenu.addEventListener("click", (event) => {
    const option = event.target.closest("[data-drink]");
    if (!option) return;
    state.drinkId = option.dataset.drink;
    closeDrinkMenu();
    commit({ resetEdits: true, fillDrinks: true, switching: true });
  });
  document.addEventListener("click", (event) => {
    if (!event.target.closest("#drink-picker")) closeDrinkMenu();
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") closeDrinkMenu();
  });

  document.querySelector("#sizes").addEventListener("click", (event) => {
    const button = event.target.closest("[data-size]");
    if (!button) return;
    state.size = button.dataset.size;
    commit({ resetEdits: true, switching: true });
  });

  document.querySelector("#presets").addEventListener("click", (event) => {
    const button = event.target.closest("[data-preset]");
    if (!button || button.dataset.preset === state.preset) return;
    state.preset = button.dataset.preset;
    commit({ switching: true });
  });

  milkSelect.addEventListener("change", () => onEdit({ milkId: milkSelect.value }));
  document.querySelector("#add-syrup").addEventListener("click", () => {
    const spec = specFor(state.preset);
    const used = new Set(spec.syrups.map((line) => line.id));
    const nextId = SWEET_OPTIONS.find((id) => !used.has(id)) || "vanilla";
    const pumps = Math.max(1, lookup(PUMPS, "standard", state.temp, state.size));
    onEdit({ syrups: [...spec.syrups, { id: nextId, pumps }] });
  });
  syrupsBox.addEventListener("change", (event) => {
    const select = event.target.closest("select[data-syrup-id]");
    if (!select) return;
    const index = Number(select.dataset.syrupId);
    const spec = specFor(state.preset);
    const syrups = spec.syrups.map((line) => ({ ...line }));
    syrups[index] = { ...syrups[index], id: select.value };
    onEdit({ syrups });
  });
  syrupsBox.addEventListener("click", (event) => {
    const steppers = event.target.closest("[data-syrup-step]");
    const remove = event.target.closest("[data-syrup-remove]");
    if (steppers) {
      const index = Number(steppers.dataset.syrupStep);
      const direction = Number(steppers.dataset.dir);
      const spec = specFor(state.preset);
      const syrups = spec.syrups.map((line) => ({ ...line }));
      syrups[index] = {
        ...syrups[index],
        pumps: Math.max(0, Math.min(12, syrups[index].pumps + direction)),
      };
      onEdit({ syrups: syrups.filter((line) => line.pumps > 0) });
      return;
    }
    if (remove) {
      const index = Number(remove.dataset.syrupRemove);
      const spec = specFor(state.preset);
      onEdit({ syrups: spec.syrups.filter((_, i) => i !== index) });
    }
  });
  document.querySelector("#blonde").addEventListener("click", () => {
    const pressed = document.querySelector("#blonde").getAttribute("aria-pressed") === "true";
    onEdit({ blonde: !pressed });
  });
  document.querySelector("#toppings").addEventListener("click", (event) => {
    const button = event.target.closest("[data-topping]");
    if (!button) return;
    onEdit({ topping: button.dataset.topping, on: button.getAttribute("aria-pressed") !== "true" });
  });
  document.querySelector("#reset").addEventListener("click", () => {
    state.edits[state.preset] = null;
    commit({ switching: true });
  });
  document.querySelector("#copy").addEventListener("click", copyOrder);

  commit({ fillDrinks: true });

  function commit({ resetEdits = false, fillDrinks = false, switching = false } = {}) {
    if (resetEdits) state.edits = blankEdits();
    if (fillDrinks) fillDrinkSelect();
    const cheat = specFor("cheat");
    const specs = { cheat, maya: specFor("maya"), lightest: specFor("lightest") };
    paintPresets(specs);
    paintEditor(specs, switching);
    paintTemp();
    paintSizes();
  }

  function fillDrinkSelect() {
    const list = DRINKS.filter((drink) => drink.temps.includes(state.temp));
    const regular = list.filter((drink) => !drink.holiday);
    const holiday = list.filter((drink) => drink.holiday);
    const current = list.find((drink) => drink.id === state.drinkId) || list[0];
    if (current) state.drinkId = current.id;
    drinkValue.textContent = current?.name || "Pick a drink";
    const group = (label, drinks) => {
      if (!drinks.length) return "";
      const options = drinks
        .map((drink) => {
          const selected = drink.id === state.drinkId;
          return `<button type="button" class="drink-option" role="option" data-drink="${drink.id}" aria-selected="${selected}">${drink.name}</button>`;
        })
        .join("");
      return `<div class="drink-group"><span class="drink-group-label">${label}</span>${options}</div>`;
    };
    drinkMenu.innerHTML = [
      group("🎅 Holiday drinks", holiday),
      group("Regular", regular),
    ].join("");
  }

  function openDrinkMenu() {
    drinkMenu.hidden = false;
    drinkTrigger.setAttribute("aria-expanded", "true");
    drinkMenu.querySelector(`[data-drink="${state.drinkId}"]`)?.focus();
  }

  function closeDrinkMenu() {
    drinkMenu.hidden = true;
    drinkTrigger.setAttribute("aria-expanded", "false");
  }

  function paintTemp() {
    document.querySelector("#temp").classList.toggle("is-iced", state.temp === "iced");
    document.querySelectorAll("#temp [data-temp]").forEach((button) => {
      button.setAttribute("aria-pressed", String(button.dataset.temp === state.temp));
    });
    document.querySelector("#venti-oz").textContent = state.temp === "iced" ? "24 oz" : "20 oz";
  }

  function paintSizes() {
    document.querySelectorAll(".size").forEach((button) => {
      const hideShort = button.dataset.size === "short" && state.temp === "iced";
      button.hidden = hideShort;
      button.setAttribute("aria-pressed", String(button.dataset.size === state.size));
    });
  }

  function paintPresets(specs) {
    document.querySelectorAll(".preset").forEach((button) => {
      const id = button.dataset.preset;
      const numbers = nutrition(specs[id]);
      const cheatCal = nutrition(specs.cheat).cal;
      button.setAttribute("aria-pressed", String(id === state.preset));
      button.classList.toggle("is-edited", Boolean(state.edits[id]));
      tween(button.querySelector("[data-num]"), numbers.cal);
      const saved = cheatCal - numbers.cal;
      let meta = `${numbers.protein}g protein`;
      if (id !== "cheat") {
        if (saved > 0) meta += ` · −${saved} vs menu`;
        else if (saved < 0) meta += ` · +${Math.abs(saved)} vs menu`;
        else meta += " · same calories";
      }
      button.querySelector("[data-meta]").textContent = meta;
    });
  }

  function paintEditor(specs, switching) {
    const spec = specs[state.preset];
    const cheat = specs.cheat;
    const numbers = nutrition(spec);
    const cheatNumbers = nutrition(cheat);
    const editor = document.querySelector("#editor");
    if (switching) {
      editor.classList.remove("is-switching");
      void editor.offsetWidth;
      editor.classList.add("is-switching");
    }
    const name = PRESET_META[state.preset].name;
    document.querySelector("#editor").dataset.active = state.preset;
    document.querySelector("#kicker").textContent = name;
    tween(document.querySelector("#cal"), numbers.cal);
    const saved = cheatNumbers.cal - numbers.cal;
    const delta = document.querySelector("#delta");
    if (state.preset === "cheat") delta.textContent = "Menu build";
    else if (saved > 0) delta.textContent = `${saved} cal under cheat day`;
    else if (saved < 0) delta.textContent = `${Math.abs(saved)} cal over cheat day`;
    else delta.textContent = "Same calories as cheat day";
    document.querySelector("#insight").textContent = insight(state.preset, numbers, cheatNumbers.cal, {
      cheat: cheatNumbers,
      maya: nutrition(specs.maya),
      lightest: nutrition(specs.lightest),
    }, spec);
    document.querySelector("#macros").textContent = `${numbers.protein}g protein · ${numbers.sugar}g sugar`;
    const script = orderScript(spec, cheat);
    document.querySelector("#script").textContent = script;
    document.querySelector("#live").textContent = `${name}, ${numbers.cal} calories. ${script}`;
    document.querySelector("#chips").innerHTML = chipList(spec, cheat).map((chip) => `<span class="chip">${chip}</span>`).join("");
    document.querySelector("#reset").hidden = !state.edits[state.preset];
    syncForm(spec);
    paintCup(spec, numbers.cal);
  }

  function syncForm(spec) {
    milkSelect.value = spec.milkId;
    const nextSyrupKey = spec.syrups.map((line) => `${line.id}:${line.pumps}`).join("|");
    if (nextSyrupKey !== syrupKey) {
      syrupKey = nextSyrupKey;
      syrupsBox.innerHTML = spec.syrups
        .map((line, index) => {
          const unit = SWEETS[line.id]?.unit || "pumps";
          return `<div class="syrup-row">
            <label class="field syrup-flavor">
              <span>${unit === "scoops" ? "Matcha" : "Flavor"}</span>
              <select data-syrup-id="${index}">${syrupOptionsHtml}</select>
            </label>
            <div class="field syrup-pumps">
              <span>${unit[0].toUpperCase() + unit.slice(1)}</span>
              <div class="stepper" aria-label="${unit}">
                <button type="button" data-syrup-step="${index}" data-dir="-1" aria-label="Fewer ${unit}">−</button>
                <span>${line.pumps}</span>
                <button type="button" data-syrup-step="${index}" data-dir="1" aria-label="More ${unit}">+</button>
              </div>
            </div>
            <button type="button" class="syrup-remove" data-syrup-remove="${index}" aria-label="Remove syrup">×</button>
          </div>`;
        })
        .join("");
      syrupsBox.querySelectorAll("select[data-syrup-id]").forEach((select) => {
        select.value = spec.syrups[Number(select.dataset.syrupId)].id;
      });
    } else {
      syrupsBox.querySelectorAll("select[data-syrup-id]").forEach((select) => {
        const index = Number(select.dataset.syrupId);
        select.value = spec.syrups[index].id;
        const steppers = select.closest(".syrup-row")?.querySelector(".stepper span");
        if (steppers) steppers.textContent = String(spec.syrups[index].pumps);
      });
    }
    document.querySelector("#syrup-empty").hidden = spec.syrups.length > 0;
    document.querySelector("#espresso-field").hidden = !spec.canBlonde;
    document.querySelector("#blonde").setAttribute("aria-pressed", String(Boolean(spec.blonde)));
    const visibleTops = spec.toppingIds.filter((id) => {
      const topping = TOPPINGS[id];
      if (topping.icedOnly && spec.temp !== "iced") return false;
      return true;
    });
    const key = `${spec.temp}:${visibleTops.join(",")}`;
    const box = document.querySelector("#toppings");
    if (key !== toppingKey) {
      toppingKey = key;
      box.innerHTML = visibleTops
        .map((id) => `<button type="button" class="topping" data-topping="${id}">${title(TOPPINGS[id].name)}</button>`)
        .join("");
    }
    document.querySelector("#topping-field").hidden = visibleTops.length === 0;
    box.querySelectorAll("[data-topping]").forEach((button) => {
      button.setAttribute("aria-pressed", String(Boolean(spec.toppings[button.dataset.topping])));
    });
  }

  function onEdit(partial) {
    const spec = specFor(state.preset);
    const edit = {
      milkId: spec.milkId,
      syrups: spec.syrups.map((line) => ({ ...line })),
      blonde: spec.blonde,
      toppings: { ...spec.toppings },
    };
    if (partial.milkId) edit.milkId = partial.milkId;
    if (partial.blonde != null) edit.blonde = partial.blonde;
    if (partial.syrups) edit.syrups = partial.syrups.map((line) => ({ id: line.id, pumps: line.pumps }));
    if (partial.topping) {
      edit.toppings[partial.topping] = partial.on;
      if (partial.on && partial.topping === "lightColdFoam") edit.toppings.coldFoam = false;
      if (partial.on && partial.topping === "coldFoam") edit.toppings.lightColdFoam = false;
    }
    state.edits[state.preset] = edit;
    commit();
  }

  function tween(node, value) {
    const key = node.id || node.closest("[data-preset]")?.dataset.preset || "n";
    const from = displayed.has(key) ? displayed.get(key) : 0;
    displayed.set(key, value);
    if (reduceMotion || from === value) {
      node.textContent = String(value);
      return;
    }
    const token = {};
    node._tween = token;
    const start = performance.now();
    const tick = (now) => {
      if (node._tween !== token) return;
      const t = Math.min(1, (now - start) / 420);
      const eased = 1 - (1 - t) ** 3;
      node.textContent = String(Math.round(from + (value - from) * eased));
      if (t < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }

  async function copyOrder() {
    const text = document.querySelector("#script").textContent;
    const button = document.querySelector("#copy");
    try {
      await navigator.clipboard.writeText(text);
      button.textContent = "Copied";
    } catch {
      const range = document.createRange();
      range.selectNodeContents(document.querySelector("#script"));
      const selection = getSelection();
      selection.removeAllRanges();
      selection.addRange(range);
      button.textContent = "Selected — copy it";
    }
    button.classList.add("is-done");
    setTimeout(() => {
      button.textContent = "Copy order";
      button.classList.remove("is-done");
    }, 1600);
  }
}

function labelMilk(id) {
  const name = MILKS[id].name;
  return name[0].toUpperCase() + name.slice(1);
}

function labelSweet(id) {
  const name = SWEETS[id].name;
  return name[0].toUpperCase() + name.slice(1);
}

function title(name) {
  return name[0].toUpperCase() + name.slice(1);
}
