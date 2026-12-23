// movement_words.js — Movement's vocabulary, copied from the Black Book pages the user sent (Dec 22 2026).
// Every entry names its page. Nothing written from memory. (Line names: word_units_data.js GATES.)

// p.5 — The Crystals and the Monopole
export const CRYSTALS = {
  personality: { crystal: "Personality Crystal", role: "The Witness", what: "Who you think you are", center: "Head",
    chains: [
      { name: "The Personality", chain: ["Space", "Form", "Illusion", "Hearing", "Music", "Freedom"], keynote: "I Communicate" },
      { name: "The Mind", chain: ["Evolution", "Gravity", "Memory", "Taste", "Love", "Light"], keynote: "I Remember" }] },
  design: { crystal: "Design Crystal", role: "The Vehicle", what: "What you say and think and do", center: "Ajna",
    chains: [
      { name: "The Body", chain: ["Being", "Matter", "Matter is", "Touch", "Sex", "Survival"], keynote: "I Am" },
      { name: "The Ego", chain: ["Design", "Structure", "Progress", "Smelt", "Life", "Art"], keynote: "I Design" }] },
  monopole: { crystal: "Magnetic Monopole", role: "The Attractor", what: "Your Uniqueness", center: "G",
    chains: [
      { name: "Individuality", chain: ["Movement", "Energy", "Creation", "Seeing", "Landscape", "Environment"], keynote: "I Create" }] },
  page: 5,
}
// the fourth word of each chain is its sense (p.5)
export const SENSES = { Space: "Hearing", Evolution: "Taste", Being: "Touch", Design: "Smelt", Movement: "Seeing" }

// p.8 — The Centers (keywords and glands)
export const CENTERS = [
  { center: "Head", words: ["Inspiration", "initiation", "undergoing"], gland: "Pineal Gland", colour: "yellow" },
  { center: "Ajna", words: ["Knowing", "intuition", "understanding"], gland: "Anterior and Posterior Pituitaries", colour: "green" },
  { center: "Throat", words: ["Action", "metamorphosis", "unfolding"], gland: "Thyroid and Parathyroid Glands", colour: "brown" },
  { center: "Heart", words: ["Ego", "zeal", "passion"], gland: "Thymus Gland", colour: "red" },
  { center: "Splenic", words: ["Balance", "judgment", "cleansing"], gland: "Spleen and Lymph System", colour: "brown" },
  { center: "Sacral", words: ["Maturation", "reproduction", "sexuality"], gland: "Ovaries and Testes", colour: "red" },
  { center: "Solar Plexus", words: ["Aspiration", "sensitivity", "emotion"], gland: "Kidneys and Pancreas", colour: "brown" },
  { center: "Base of the Spine", words: ["Assertion", "energy", "evolution"], gland: "Adrenal Glands", colour: "brown" },
  { center: "G", words: ["Spirituality", "gravity", "attraction", "love"], gland: "Liver", colour: "yellow" },
]   // colours: p.9 body graph caption (noted; hue comes from the circle of fifths)

// p.7 — The Hexagrams
export const HEXAGRAMS = ["The Creative", "The Receptive", "Difficulty at the Beginning", "Youthful Folly", "Waiting", "Conflict",
  "The Army", "Holding Together", "The Taming Power of the Small", "Treading", "Peace", "Standstill", "Fellowship of Man",
  "Possession in Great Measure", "Modesty", "Enthusiasm", "Following", "Work on What Has Been Spoilt", "Approach",
  "Contemplation", "Biting Through", "Grace", "Splitting Apart", "Returning", "Innocence", "The Taming Power of the Great",
  "Nourishment", "Preponderance of the Great", "The Abysmal", "Clinging Fire", "Influence", "Duration", "Retreat",
  "Power of the Great", "Progress", "Darkening of the Light", "Family", "Opposition", "Obstruction", "Deliverance",
  "Decrease", "Increase", "Breakthrough", "Coming to Meet", "Gathering Together", "Pushing Upward", "Oppression", "The Well",
  "Revolution", "The Cauldron", "The Arousing", "Keeping Still", "Development", "The Marrying Maiden", "Abundance",
  "The Wanderer", "The Gentle", "The Joyous", "Dispersion", "Limitation", "Inner Truth", "Preponderance of the Small",
  "After Completion", "Before Completion"]   // index 0 = hexagram 1

// pp.9–10 — channel keynotes, as far as the photographed pages show them
export const CHANNELS = [
  ["64-47", "Abstraction", "A design of mental activity and clarity"], ["61-24", "Awareness", "A design of a thinker"],
  ["63-4", "Logic", "A design of mental ease mixed with doubt"], ["17-62", "Acceptance", "A design of an organizational being"],
  ["43-23", "Structuring", "A design of individuality"], ["11-56", "Curiosity", "A design of a searcher"],
  ["16-48", "The Wave Length", "A design of talent"], ["20-57", "The Brain Wave", "A design of penetrating awareness"],
  ["20-34", "Charisma", "A design where thoughts must become deeds"], ["32-54", "Transformation", "A design of being driven"],
  ["28-38", "Struggle", "A design of stubbornness"], ["18-58", "Judgment", "A design of insatiability"],
  ["20-10", "Awakening", "A design of commitment to higher principles"], ["31-7", "The Alpha", "For 'good' or 'bad', a design of leadership"],
  ["8-1", "Inspiration", "The creative role model"], ["33-13", "The Prodigal", "The design of the witness"],
  ["10-34", "Exploration", "A design of following one's convictions"], ["15-5", "Rhythm", "A design of being in the flow"],
  ["2-14", "The Beat", "A design of being the keeper of keys"], ["46-29", "Discovery", "A design of succeeding where others fail"],
  ["10-57", "Perfected Form", "A design of survival"], ["57-34", "Power", "A design of an archetype"],
  ["50-27", "Preservation", "A design of custodianship"], ["45-21", "Money", "A design of a materialist"],
  ["59-6", "Mating", "A design focused on reproduction"], ["42-53", "Maturation", "A design of balanced development, cyclic"],
  ["3-60", "Mutation", null], ["26-44", "Surrender", "A design of a transmitter"], ["25-51", "Initiation", "A design of needing to be first"],
]   // the rest of the list was cut off in the photos; marked missing, not filled from memory
export const MISSING = ["channels after 25-51 (not in the photographed pages)", "3-60 keynote text (cut off)",
  "planet keywords (p.11)", "colour/tone/base names (Colors book)", "alternative keywords", "period words"]
