// Reusable profanity detection for Thai language
// Exports a comprehensive blocklist and a helper function

const BLOCKED_WORDS = [
  // very common strong words
  "เหี้ย",
  "ควย",
  "หี",
  "หี",
  "สัส",
  "สัด",
  "ควาย",
  "บ้า",
  "ห่า",
  "ไอ้",
  "เชี่ย",
  "ถ่อย",
  "หมา",
  "ไอ้เหี้ย",
  "อีเหี้ย",
  "ไอ้เวร",
  "ไอ้สวะ",
  "อัปรีย์",
  "จัญไร",
  "เฮงซวย",
  "ส้นตีน",
  "ไอ้ควาย",
  "ไอ้หน้าหี",
  "ไอ้หัวควย",
  "ไอ้สัตว์เอ๊ย",
  // sexual / genitals
  "แตด",
  "กระดอ",
  "อีดอก",
  "ดอกทอง",
  "ไอ้ดอก",
  "มึง",
  "กู",
  "เย็ด",
  "แม่ง",
  "ไอ้เย็ด",
  "อีร่าน",
  "อีสำส่อน",
  // light-medium
  "ไอบ้า",
  "ไอ้โง่",
  "ไอ้ทึ่ม",
  "ไอ้เพี้ยน",
  "ไอ้บ้าเอ๊ย",
  "ไอ้บื้อ",
  "ไอ้เต่า",
  "ไอ้ฟาย",
  "ไอ้เหม่ง",
  "ไอ้ดำ",
  "อ้วนควาย",
  "ไอ้หน้าแก่",
  // internet slang / variants
  "เห้",
  "ควายยย",
  "สัสสส",
  "ห่าาาา",
  "แม่งเอ๊ย",
  "เหี้ยไร",
  "อะไรวะ",
  "ส้นตีนไร",
  "อีผี",
  "อีควาย",
  "ไอสัส",
  "อิผัว",
  "อิตาหมี",
  "ไอ้เอ๋อ",
  // very severe / insulting to family
  "ไอ้ลูกหนี้",
  "ไอ้ลูกไม่มีพ่อ",
  "ไอ้ลูกไม่รักดี",
  "อีลูกทรพี",
  "ไอ้เชี่ยลูกหมา",
  "ไอ้หน้าควย",
  "ไอ้ลูกเมียน้อย",
  "อีแม่งูพิษ",
  // regional/slang
  "หำ",
  "หมอย",
  "ไอ้มึน",
  "ไอ้ซั่ว",
  "อีพ่อมึงตาย",
  "จ๊าดง่าว",
  "เหี้ยหลำ",
  "ไอ้ดอกพี่",
  "ไอสาด",
];

// Escape regex special chars in each blocked word
// Normalize text: lowercase, remove diacritics, collapse repeated characters,
// replace punctuation/symbols with spaces to preserve token boundaries
// this helps catch obfuscation like "สััส" vs "สัสสส" while keeping token-level checks
function normalizeText(text: string) {
  if (!text) return "";
  // NFD normalization then strip combining marks
  let t = text.normalize("NFD").replace(/\p{M}/gu, "");
  t = t.toLowerCase();
  // replace punctuation/symbols with spaces (preserve token boundaries)
  t = t.replace(/[\p{P}\p{S}]+/gu, " ");
  // collapse repeated characters (e.g., สัสสส -> สัส)
  t = t.replace(/(.)\1{2,}/gu, "$1$1");
  // collapse multiple spaces
  t = t.replace(/\s+/g, " ").trim();
  return t;
}
// Normalize blocked words the same way we normalize input, then dedupe and build a Set
const NORMALIZED_BLOCKED = new Set(
  BLOCKED_WORDS.map((w) => normalizeText(w)).filter(Boolean)
);

// Convert set to array for segmentation checks
const NORMALIZED_BLOCKED_LIST = Array.from(NORMALIZED_BLOCKED).filter(Boolean);

// Check whether the token can be fully segmented into one or more blocked words
function isConcatenationOfBlockedWords(token: string) {
  if (!token) return false;
  const n = token.length;
  const dp = new Array(n + 1).fill(false);
  dp[0] = true;
  for (let i = 0; i < n; i++) {
    if (!dp[i]) continue;
    for (const w of NORMALIZED_BLOCKED_LIST) {
      const L = w.length;
      if (token.startsWith(w, i)) dp[i + L] = true;
    }
  }
  return dp[n] === true;
}

export function containsProfanity(text: string) {
  const norm = normalizeText(text);
  if (!norm) return false;
  // Split into tokens (by whitespace) and test each token separately
  const tokens = norm.split(/\s+/).filter(Boolean);
  for (const token of tokens) {
    // Only flag when a token exactly matches a blocked word (after normalization).
    // This avoids false positives from substring matches in benign words.
    if (NORMALIZED_BLOCKED.has(token)) return true;
    // Also flag when a token is a concatenation of blocked words (e.g., "เหี้ยหี")
    if (isConcatenationOfBlockedWords(token)) return true;
  }
  return false;
}

export const BLOCKLIST = BLOCKED_WORDS;

export default containsProfanity;
