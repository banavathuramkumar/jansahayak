// Lightweight, zero-dependency phonetic transliterator for Indian scripts.
// Used ONLY as a fallback when the user's browser/OS lacks a native speechSynthesis voice
// for the target Indian language (prevents silent playback on Windows/Linux SAPI5).

const SCRIPT_MAPS = {
  // Devanagari (Hindi / Marathi)
  devanagari: {
    base: 0x0900,
    vowels: {
      0x05: 'a', 0x06: 'aa', 0x07: 'i', 0x08: 'ee', 0x09: 'u', 0x0A: 'oo',
      0x0B: 'ri', 0x0F: 'e', 0x10: 'ai', 0x13: 'o', 0x14: 'au', 0x0D: 'e', 0x11: 'o',
    },
    matras: {
      0x3E: 'aa', 0x3F: 'i', 0x40: 'ee', 0x41: 'u', 0x42: 'oo', 0x43: 'ri',
      0x47: 'e', 0x48: 'ai', 0x4B: 'o', 0x4C: 'au', 0x45: 'e', 0x49: 'o',
    },
    virama: 0x4D,
    anusvara: [0x02, 0x01],
    visarga: 0x03,
    consonants: {
      0x15: 'k', 0x16: 'kh', 0x17: 'g', 0x18: 'gh', 0x19: 'ng',
      0x1A: 'ch', 0x1B: 'chh', 0x1C: 'j', 0x1D: 'jh', 0x1E: 'ny',
      0x1F: 't', 0x20: 'th', 0x21: 'd', 0x22: 'dh', 0x23: 'n',
      0x24: 't', 0x25: 'th', 0x26: 'd', 0x27: 'dh', 0x28: 'n',
      0x2A: 'p', 0x2B: 'ph', 0x2C: 'b', 0x2D: 'bh', 0x2E: 'm',
      0x2F: 'y', 0x30: 'r', 0x31: 'r', 0x32: 'l', 0x33: 'l', 0x35: 'v',
      0x36: 'sh', 0x37: 'sh', 0x38: 's', 0x39: 'h',
    },
  },
  // Telugu
  telugu: {
    base: 0x0C00,
    vowels: {
      0x05: 'a', 0x06: 'aa', 0x07: 'i', 0x08: 'ee', 0x09: 'u', 0x0A: 'oo',
      0x0B: 'ru', 0x0E: 'e', 0x0F: 'ee', 0x10: 'ai', 0x12: 'o', 0x13: 'oo', 0x14: 'au',
    },
    matras: {
      0x3E: 'aa', 0x3F: 'i', 0x40: 'ee', 0x41: 'u', 0x42: 'oo', 0x43: 'ru',
      0x46: 'e', 0x47: 'ee', 0x48: 'ai', 0x4A: 'o', 0x4B: 'oo', 0x4C: 'au',
    },
    virama: 0x4D,
    anusvara: [0x02, 0x01],
    visarga: 0x03,
    consonants: {
      0x15: 'k', 0x16: 'kh', 0x17: 'g', 0x18: 'gh', 0x19: 'ng',
      0x1A: 'ch', 0x1B: 'chh', 0x1C: 'j', 0x1D: 'jh', 0x1E: 'ny',
      0x1F: 't', 0x20: 'th', 0x21: 'd', 0x22: 'dh', 0x23: 'n',
      0x24: 't', 0x25: 'th', 0x26: 'd', 0x27: 'dh', 0x28: 'n',
      0x2A: 'p', 0x2B: 'ph', 0x2C: 'b', 0x2D: 'bh', 0x2E: 'm',
      0x2F: 'y', 0x30: 'r', 0x31: 'r', 0x32: 'l', 0x33: 'l', 0x35: 'v',
      0x36: 'sh', 0x37: 'sh', 0x38: 's', 0x39: 'h',
    },
  },
  // Tamil
  tamil: {
    base: 0x0B80,
    vowels: {
      0x05: 'a', 0x06: 'aa', 0x07: 'i', 0x08: 'ee', 0x09: 'u', 0x0A: 'oo',
      0x0E: 'e', 0x0F: 'ee', 0x10: 'ai', 0x12: 'o', 0x13: 'oo', 0x14: 'au',
    },
    matras: {
      0x3E: 'aa', 0x3F: 'i', 0x40: 'ee', 0x41: 'u', 0x42: 'oo',
      0x46: 'e', 0x47: 'ee', 0x48: 'ai', 0x4A: 'o', 0x4B: 'oo', 0x4C: 'au',
    },
    virama: 0x4D,
    anusvara: [0x02],
    visarga: 0x03,
    consonants: {
      0x15: 'k', 0x19: 'ng', 0x1A: 'ch', 0x1C: 'j', 0x1E: 'ny',
      0x1F: 't', 0x23: 'n', 0x24: 'th', 0x28: 'n', 0x29: 'n',
      0x2A: 'p', 0x2E: 'm', 0x2F: 'y', 0x30: 'r', 0x31: 'r',
      0x32: 'l', 0x33: 'l', 0x34: 'zh', 0x35: 'v', 0x37: 'sh', 0x38: 's', 0x39: 'h',
    },
  },
  // Kannada
  kannada: {
    base: 0x0C80,
    vowels: {
      0x05: 'a', 0x06: 'aa', 0x07: 'i', 0x08: 'ee', 0x09: 'u', 0x0A: 'oo',
      0x0B: 'ru', 0x0E: 'e', 0x0F: 'ee', 0x10: 'ai', 0x12: 'o', 0x13: 'oo', 0x14: 'au',
    },
    matras: {
      0x3E: 'aa', 0x3F: 'i', 0x40: 'ee', 0x41: 'u', 0x42: 'oo', 0x43: 'ru',
      0x46: 'e', 0x47: 'ee', 0x48: 'ai', 0x4A: 'o', 0x4B: 'oo', 0x4C: 'au',
    },
    virama: 0x4D,
    anusvara: [0x02],
    visarga: 0x03,
    consonants: {
      0x15: 'k', 0x16: 'kh', 0x17: 'g', 0x18: 'gh', 0x19: 'ng',
      0x1A: 'ch', 0x1B: 'chh', 0x1C: 'j', 0x1D: 'jh', 0x1E: 'ny',
      0x1F: 't', 0x20: 'th', 0x21: 'd', 0x22: 'dh', 0x23: 'n',
      0x24: 't', 0x25: 'th', 0x26: 'd', 0x27: 'dh', 0x28: 'n',
      0x2A: 'p', 0x2B: 'ph', 0x2C: 'b', 0x2D: 'bh', 0x2E: 'm',
      0x2F: 'y', 0x30: 'r', 0x32: 'l', 0x33: 'l', 0x35: 'v',
      0x36: 'sh', 0x37: 'sh', 0x38: 's', 0x39: 'h',
    },
  },
  // Malayalam
  malayalam: {
    base: 0x0D00,
    vowels: {
      0x05: 'a', 0x06: 'aa', 0x07: 'i', 0x08: 'ee', 0x09: 'u', 0x0A: 'oo',
      0x0B: 'ru', 0x0E: 'e', 0x0F: 'ee', 0x10: 'ai', 0x12: 'o', 0x13: 'oo', 0x14: 'au',
    },
    matras: {
      0x3E: 'aa', 0x3F: 'i', 0x40: 'ee', 0x41: 'u', 0x42: 'oo', 0x43: 'ru',
      0x46: 'e', 0x47: 'ee', 0x48: 'ai', 0x4A: 'o', 0x4B: 'oo', 0x4C: 'au',
    },
    virama: 0x4D,
    anusvara: [0x02],
    visarga: 0x03,
    consonants: {
      0x15: 'k', 0x16: 'kh', 0x17: 'g', 0x18: 'gh', 0x19: 'ng',
      0x1A: 'ch', 0x1B: 'chh', 0x1C: 'j', 0x1D: 'jh', 0x1E: 'ny',
      0x1F: 't', 0x20: 'th', 0x21: 'd', 0x22: 'dh', 0x23: 'n',
      0x24: 't', 0x25: 'th', 0x26: 'd', 0x27: 'dh', 0x28: 'n',
      0x2A: 'p', 0x2B: 'ph', 0x2C: 'b', 0x2D: 'bh', 0x2E: 'm',
      0x2F: 'y', 0x30: 'r', 0x31: 'r', 0x32: 'l', 0x33: 'l', 0x34: 'zh', 0x35: 'v',
      0x36: 'sh', 0x37: 'sh', 0x38: 's', 0x39: 'h',
    },
  },
  // Bengali
  bengali: {
    base: 0x0980,
    vowels: {
      0x05: 'o', 0x06: 'aa', 0x07: 'i', 0x08: 'ee', 0x09: 'u', 0x0A: 'oo',
      0x0B: 'ri', 0x0F: 'e', 0x10: 'oi', 0x13: 'o', 0x14: 'ou',
    },
    matras: {
      0x3E: 'aa', 0x3F: 'i', 0x40: 'ee', 0x41: 'u', 0x42: 'oo', 0x43: 'ri',
      0x47: 'e', 0x48: 'oi', 0x4B: 'o', 0x4C: 'ou',
    },
    virama: 0x4D,
    anusvara: [0x02, 0x01],
    visarga: 0x03,
    consonants: {
      0x15: 'k', 0x16: 'kh', 0x17: 'g', 0x18: 'gh', 0x19: 'ng',
      0x1A: 'ch', 0x1B: 'chh', 0x1C: 'j', 0x1D: 'jh', 0x1E: 'ny',
      0x1F: 't', 0x20: 'th', 0x21: 'd', 0x22: 'dh', 0x23: 'n',
      0x24: 't', 0x25: 'th', 0x26: 'd', 0x27: 'dh', 0x28: 'n',
      0x2A: 'p', 0x2B: 'ph', 0x2C: 'b', 0x2D: 'bh', 0x2E: 'm',
      0x2F: 'j', 0x30: 'r', 0x32: 'l', 0x36: 'sh', 0x37: 'sh', 0x38: 's', 0x39: 'h',
    },
  },
};

function findScript(code) {
  for (const spec of Object.values(SCRIPT_MAPS)) {
    if (code >= spec.base && code <= spec.base + 0x7F) {
      return spec;
    }
  }
  return null;
}

/**
 * Converts Indic Unicode text into readable Latin phonetics so an English/Indian-English
 * speechSynthesis voice can speak it aloud when no native regional voice is installed.
 */
export function indicToPhonetic(text) {
  if (!text) return '';
  let out = '';
  const chars = Array.from(text);

  for (let i = 0; i < chars.length; i += 1) {
    const ch = chars[i];
    const code = ch.charCodeAt(0);

    // Replace Devanagari danda / double danda and ₹ symbol for clean speech
    if (code === 0x0964 || code === 0x0965) {
      out += '. ';
      continue;
    }
    if (ch === '₹') {
      out += ' rupees ';
      continue;
    }

    const spec = findScript(code);
    if (!spec) {
      out += ch;
      continue;
    }

    const offset = code - spec.base;

    // Indic digits 0x66..0x6F
    if (offset >= 0x66 && offset <= 0x6F) {
      out += String(offset - 0x66);
      continue;
    }

    if (spec.vowels[offset]) {
      out += spec.vowels[offset];
      continue;
    }

    if (spec.consonants[offset]) {
      const cons = spec.consonants[offset];
      const nextCh = chars[i + 1];
      const nextOffset = nextCh ? nextCh.charCodeAt(0) - spec.base : -1;

      if (nextOffset === spec.virama) {
        out += cons;
        i += 1;
      } else if (spec.matras[nextOffset]) {
        out += cons + spec.matras[nextOffset];
        i += 1;
      } else {
        out += `${cons}a`;
      }
      continue;
    }

    if (spec.anusvara.includes(offset)) {
      out += 'n';
      continue;
    }
    if (offset === spec.visarga) {
      out += 'h';
      continue;
    }
    if (spec.matras[offset]) {
      out += spec.matras[offset];
    }
  }

  return out
    .replace(/https?:\/\/\S+/g, 'official website')
    .replace(/\s+/g, ' ')
    .trim();
}
