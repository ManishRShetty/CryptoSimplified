export type VisualizerType =
  | "hill-2x2"
  | "hill-3x3"
  | "playfair-eng"
  | "playfair-monarchy"
  | "network-model"
  | "symmetric-model"
  | "otp-xor"
  | "steganography"
  | "des"
  | "caesar"
  | "vigenere"
  | "monoalphabetic"
  | "feistel";

export interface QuizQuestion {
  prompt: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface ExamQuestion {
  id: number;
  unit: 1 | 2 | 3;
  shortTitle: string;
  tag: string;
  isNumerical: boolean;
  fullPrompt: string;
  visualizer: VisualizerType;
  xp: number;
  emoji: string;
  examNotes: {
    keyIdea: string;
    points: string[];
    formulas?: string[];
  };
  quiz: QuizQuestion[];
}

export const UNITS = [
  {
    id: 1 as const,
    title: "Unit 1: Security Foundations & Models",
    subtitle: "How messages travel safely, symmetric models & hidden ink",
    color: "#1CB0F6",
    darkColor: "#1899D6",
    bgLight: "#E8F7FF",
  },
  {
    id: 2 as const,
    title: "Unit 2: Classical & Polygraphic Ciphers",
    subtitle: "Caesar, Monoalphabetic, Vigenère, Playfair & Hill Matrix Math",
    color: "#58CC02",
    darkColor: "#46A302",
    bgLight: "#EAFFDB",
  },
  {
    id: 3 as const,
    title: "Unit 3: Perfect Secrecy, Feistel & DES",
    subtitle: "XOR / One-Time Pad, S-Boxes, P-Boxes & the 16-Round DES Engine",
    color: "#CE82FF",
    darkColor: "#A555D9",
    bgLight: "#F7EBFF",
  },
];

export const QUESTIONS: ExamQuestion[] = [
  // UNIT 1
  {
    id: 3,
    unit: 1,
    shortTitle: "Model for Network Security",
    tag: "DEC/JAN '26 Q1c (7M) + QB",
    isNumerical: false,
    emoji: "🛡️",
    xp: 50,
    fullPrompt:
      "With a neat diagram, explain the Model for Network Security (roles of sender, receiver, opponent, security transformation, secret information, and trusted third party).",
    visualizer: "network-model",
    examNotes: {
      keyIdea:
        "A message must be transformed using secret info before crossing an untrusted channel where an opponent can intercept or alter it.",
      points: [
        "Sender & Receiver: Principal parties who wish to exchange information securely.",
        "Information Channel: The insecure network/medium (e.g., Internet) monitored by attackers.",
        "Security-Related Transformation: Encryption or authentication code applied to the message.",
        "Secret Information: Encryption key(s) shared or generated for the transformation.",
        "Trusted Third Party (TTP): Distributes secret keys or arbitrates disputes between sender & receiver.",
        "Opponent (Attacker): Attempts to read (passive) or modify/forge (active) the message on the channel.",
      ],
      formulas: [
        "Four Basic Tasks: (1) Design algorithm, (2) Generate secret info, (3) Distribute secret info, (4) Specify protocol.",
      ],
    },
    quiz: [
      {
        prompt: "What is the primary role of the Trusted Third Party (TTP) in the Network Security Model?",
        options: [
          "To intercept messages on the information channel",
          "To distribute secret information/keys and arbitrate disputes",
          "To replace the sender's encryption algorithm",
          "To compress the plaintext before transmission",
        ],
        correctIndex: 1,
        explanation: "The TTP securely distributes secret keys to sender & receiver and can act as an arbiter.",
      },
      {
        prompt: "Which component actually scrambles or authenticates the message before it enters the channel?",
        options: [
          "Security-related transformation",
          "Opponent",
          "Information channel",
          "Trusted Third Party",
        ],
        correctIndex: 0,
        explanation: "The security-related transformation (using secret info) converts plaintext into a secure form.",
      },
    ],
  },
  {
    id: 11,
    unit: 1,
    shortTitle: "Symmetric Cipher Model",
    tag: "QUESTION BANK",
    isNumerical: false,
    emoji: "🔑",
    xp: 50,
    fullPrompt:
      "Explain the Symmetric Cipher Model with a neat diagram. List and explain the five elements of a symmetric encryption scheme and the requirements for secure symmetric encryption.",
    visualizer: "symmetric-model",
    examNotes: {
      keyIdea:
        "Both sender and receiver share the exact same secret key K for encryption E and decryption D.",
      points: [
        "1. Plaintext (X): The original intelligible message or data fed into the algorithm.",
        "2. Encryption Algorithm (E): Performs substitutions and transformations on plaintext.",
        "3. Secret Key (K): Input to E; controls the exact substitutions/transformations.",
        "4. Ciphertext (Y): The scrambled output produced by Y = E(K, X).",
        "5. Decryption Algorithm (D): Runs E in reverse using the same key: X = D(K, Y).",
        "Requirements for Security: (a) A strong encryption algorithm (opponent shouldn't break it even knowing E and sample pairs), (b) Sender & receiver must obtain and keep the secret key K securely.",
      ],
      formulas: ["Y = E(K, X)", "X = D(K, Y)"],
    },
    quiz: [
      {
        prompt: "In the symmetric cipher model, what are the two requirements for secure use?",
        options: [
          "Secret algorithm + public key",
          "Strong encryption algorithm + secure key distribution/storage",
          "Fast CPU + large plaintext",
          "Trusted opponent + weak key",
        ],
        correctIndex: 1,
        explanation: "By Kerckhoffs' principle, the algorithm can be public, so security relies on a strong algorithm and keeping the key K secret.",
      },
      {
        prompt: "Which equation represents decryption in a symmetric cipher?",
        options: ["Y = E(K, X)", "X = D(K, Y)", "K = E(X, Y)", "Y = D(K, X)"],
        correctIndex: 1,
        explanation: "Decryption takes secret key K and ciphertext Y to recover plaintext X: X = D(K, Y).",
      },
    ],
  },
  {
    id: 5,
    unit: 1,
    shortTitle: "Steganography vs Cryptography",
    tag: "DEC/JAN '26 Q1b (6M) + QB",
    isNumerical: false,
    emoji: "🖼️",
    xp: 50,
    fullPrompt:
      "Write a short note on Steganography, its advantages and disadvantages, and differentiate between cryptography and steganography with suitable examples.",
    visualizer: "steganography",
    examNotes: {
      keyIdea:
        "Cryptography hides the MEANING of a message; Steganography hides the EXISTENCE of the message.",
      points: [
        "Steganography techniques: Invisible ink, microdots, character marking, and digital LSB (Least Significant Bit) substitution in images/audio.",
        "Advantages: Doesn't attract attention from attackers; can be combined with cryptography for double protection.",
        "Disadvantages: High overhead (needs a large cover medium for a small secret); once the hiding method is discovered, the secret is completely exposed.",
        "Cryptography vs Steganography: Crypto output (ciphertext) looks obviously unreadable and invites attack; Stego output (cover image) looks completely normal.",
      ],
      formulas: [
        "LSB Example: Pixel Red = 1101011[0] → hide bit '1' → 1101011[1] (invisible to human eye!)",
      ],
    },
    quiz: [
      {
        prompt: "What is the main disadvantage of steganography compared to cryptography?",
        options: [
          "It always requires a 256-bit key",
          "It requires high overhead (large cover file) and fails once the hiding method is known",
          "It makes the message look like random gibberish",
          "It cannot hide text",
        ],
        correctIndex: 1,
        explanation: "Steganography needs a large cover medium to hide a tiny payload and relies on secrecy of the method.",
      },
      {
        prompt: "Hiding a secret bit in the Least Significant Bit (LSB) of an image pixel is an example of:",
        options: ["Hill Cipher", "Steganography", "Feistel Cipher", "Brute-force attack"],
        correctIndex: 1,
        explanation: "LSB embedding hides the existence of data inside a normal-looking cover image.",
      },
    ],
  },

  // UNIT 2
  {
    id: 7,
    unit: 2,
    shortTitle: "Caesar Cipher & Brute-Force",
    tag: "QB NUMERICAL",
    isNumerical: true,
    emoji: "🏛️",
    xp: 60,
    fullPrompt:
      'Explain substitution ciphers and describe the Caesar Cipher. Numerical: Encrypt the plaintext "MEET ME AFTER THE TOGA PARTY" using Caesar Cipher with shift k = 3. Show how brute-force attack is applied on Caesar cipher.',
    visualizer: "caesar",
    examNotes: {
      keyIdea:
        "Caesar Cipher shifts every letter forward by k positions mod 26. Because there are only 25 possible keys, brute-force breaks it instantly!",
      points: [
        "Substitution Cipher: Replaces each plaintext letter with another letter/symbol.",
        "For k = 3: A→D, B→E, ..., M→P, E→H, T→W.",
        '"MEET ME AFTER THE TOGA PARTY" → "PHHW PH DIWHU WKH WRJD SDUWB".',
        "Brute-Force Attack: Try all 25 non-trivial shifts (k = 1 to 25) until readable English appears.",
      ],
      formulas: [
        "Encryption: C = E(k, p) = (p + k) mod 26",
        "Decryption: p = D(k, C) = (C - k) mod 26",
      ],
    },
    quiz: [
      {
        prompt: 'Using Caesar Cipher with shift k = 3, what does "MEET" encrypt to?',
        options: ["PHHW", "NFGU", "OIIV", "KBBQ"],
        correctIndex: 0,
        explanation: "M(12)+3=P(15), E(4)+3=H(7), E(4)+3=H(7), T(19)+3=W(22) → PHHW.",
      },
      {
        prompt: "How many keys must an attacker test in a brute-force attack on the Caesar cipher?",
        options: ["26!", "25", "2^56", "128"],
        correctIndex: 1,
        explanation: "There are only 25 non-zero shifts (k = 1..25), making brute-force trivial.",
      },
    ],
  },
  {
    id: 12,
    unit: 2,
    shortTitle: "Monoalphabetic & Frequency Analysis",
    tag: "QUESTION BANK",
    isNumerical: false,
    emoji: "📊",
    xp: 50,
    fullPrompt:
      "Explain Monoalphabetic Cipher. Discuss why it is vulnerable to frequency analysis, digram, and trigram analysis with a suitable illustration.",
    visualizer: "monoalphabetic",
    examNotes: {
      keyIdea:
        "Even though a monoalphabetic cipher has 26! ≈ 4×10²⁶ keys, it preserves the statistical fingerprint of English letters!",
      points: [
        "Single-letter frequencies: E (12.7%), T (9.1%), A (8.2%), O (7.5%) appear most often in English.",
        "Digrams (2-letter pairs): TH, HE, IN, ER, AN are the most frequent.",
        "Trigrams (3-letter groups): THE, AND, ING, ENT help confirm guesses immediately.",
        "Because each plaintext letter always maps to the SAME ciphertext letter, counting frequencies in ciphertext cracks the mapping.",
      ],
      formulas: ["Keyspace = 26! ≈ 4 × 10²⁶ (huge, yet broken by statistics!)"],
    },
    quiz: [
      {
        prompt: "Why does a 26! keyspace NOT protect a monoalphabetic cipher?",
        options: [
          "Computers can test 26! keys in 1 second",
          "It preserves letter, digram, and trigram frequencies of the language",
          "It uses matrix multiplication",
          "The key is always k = 3",
        ],
        correctIndex: 1,
        explanation: "Relative letter frequencies (like E ≈ 12.7%, TH, THE) pass straight through a fixed 1-to-1 substitution.",
      },
      {
        prompt: "Which letter is typically the most frequent in English plaintext (and its mapped letter in ciphertext)?",
        options: ["Z", "Q", "E", "X"],
        correctIndex: 2,
        explanation: "'E' (~12.7%) is the most common letter in English.",
      },
    ],
  },
  {
    id: 10,
    unit: 2,
    shortTitle: "Vigenère Cipher",
    tag: "QB NUMERICAL",
    isNumerical: true,
    emoji: "🎛️",
    xp: 60,
    fullPrompt:
      'Explain Polyalphabetic Ciphers and describe the Vigenère Cipher with encryption and decryption equations. Numerical: Encrypt the message "WEAREDISCOVEREDSAVEYOURSELF" using the keyword "DECEPTIVE".',
    visualizer: "vigenere",
    examNotes: {
      keyIdea:
        "Polyalphabetic ciphers flatten single-letter frequencies by using a repeating keyword so the same plaintext letter maps to different ciphertext letters.",
      points: [
        "Repeat keyword DECEPTIVE to match the 27-letter plaintext.",
        "Each letter pair (P_i, K_i) uses a different Caesar shift!",
        'Plaintext: WEAREDISCOVEREDSAVEYOURSELF → Ciphertext: ZICVTWQNGRZGVTWAVZHCQYGLMGJ.',
      ],
      formulas: [
        "Encryption: C_i = (P_i + K_{i mod m}) mod 26",
        "Decryption: P_i = (C_i - K_{i mod m} + 26) mod 26",
      ],
    },
    quiz: [
      {
        prompt: 'In Vigenère, encrypting "W" (22) with key "D" (3) gives:',
        options: ["Z (25)", "A (0)", "Y (24)", "T (19)"],
        correctIndex: 0,
        explanation: "(22 + 3) mod 26 = 25 → Z.",
      },
      {
        prompt: "How does Vigenère improve upon a monoalphabetic cipher?",
        options: [
          "It uses a 5×5 matrix",
          "It flattens letter frequency distributions using multiple shift alphabets",
          "It hides data in image pixels",
          "It uses 64-bit Feistel rounds",
        ],
        correctIndex: 1,
        explanation: "Because the key repeats, the same plaintext letter (like 'E') encrypts to different ciphertext letters.",
      },
    ],
  },
  {
    id: 2,
    unit: 2,
    shortTitle: 'Playfair: "ENGINEERING"',
    tag: "DEC/JAN '26 Q2a (7M) • NUMERICAL",
    isNumerical: true,
    emoji: "🧩",
    xp: 70,
    fullPrompt:
      'State the rules used for encryption in PLAYFAIR cipher and encrypt the message "COMPUTER" using the keyword "ENGINEERING" using PLAYFAIR cipher.',
    visualizer: "playfair-eng",
    examNotes: {
      keyIdea:
        "Build a 5×5 matrix (I/J share a cell) from the keyword, split plaintext into digraphs, and apply Row / Column / Rectangle rules.",
      points: [
        "Digraph Prep: Split into pairs. If a pair has identical letters (e.g. LL), insert 'X'. If odd length, pad with 'X'.",
        "Rule 1 (Same Row): Replace each letter with the one to its immediate RIGHT (wrap around).",
        "Rule 2 (Same Column): Replace each letter with the one immediately BELOW (wrap around).",
        "Rule 3 (Rectangle): Replace each letter with the letter in its own row and the other letter's column.",
        'Keyword "ENGINEERING" → unique letters: E, N, G, I, R, then A, B, C, D, F, H, K, L, M, O, P, Q, S, T, U, V, W, X, Y, Z.',
      ],
      formulas: ['"COMPUTER" → pairs CO, MP, UT, ER'],
    },
    quiz: [
      {
        prompt: "In Playfair cipher, what do you do if two letters in a plaintext pair are in the SAME ROW?",
        options: [
          "Move one cell down",
          "Move one cell to the right (wrapping around)",
          "Swap their columns",
          "Insert 'Z' between them",
        ],
        correctIndex: 1,
        explanation: "Same row → shift right by 1 column (wrapping from col 4 to col 0).",
      },
      {
        prompt: "Which two letters share a single cell in the standard 5×5 Playfair matrix?",
        options: ["U and V", "C and K", "I and J", "X and Z"],
        correctIndex: 2,
        explanation: "25 cells hold 26 letters by combining I and J into one cell.",
      },
    ],
  },
  {
    id: 8,
    unit: 2,
    shortTitle: 'Playfair: "MONARCHY"',
    tag: "QB NUMERICAL",
    isNumerical: true,
    emoji: "👑",
    xp: 70,
    fullPrompt:
      'Explain the Playfair Cipher with a neat diagram and describe its encryption rules. Numerical: Construct the Playfair matrix using the keyword "MONARCHY" and encrypt the plaintext "INSTRUMENT".',
    visualizer: "playfair-monarchy",
    examNotes: {
      keyIdea:
        "Classic textbook Playfair example: MONARCHY matrix + INSTRUMENT → pairs IN, ST, RU, ME, NT.",
      points: [
        "Row 1: M O N A R | Row 2: C H Y B D | Row 3: E F G I/J K | Row 4: L P Q S T | Row 5: U V W X Z.",
        "Pairs for INSTRUMENT: IN, ST, RU, ME, NT (no duplicate letters in any pair, even length).",
        "Encrypts to: GA TL MZ CL RQ → GATLMZCLRQ.",
      ],
      formulas: ['"INSTRUMENT" → "GATLMZCLRQ"'],
    },
    quiz: [
      {
        prompt: 'In the MONARCHY Playfair matrix, what are the 5 letters in the first row?',
        options: ["M O N A R", "M O N A C", "A B C D E", "I N S T R"],
        correctIndex: 0,
        explanation: "The first 5 unique letters of MONARCHY are M, O, N, A, R.",
      },
      {
        prompt: 'What is the Playfair ciphertext for "INSTRUMENT" with keyword "MONARCHY"?',
        options: ["GATLMZCLRQ", "MONARCHYAB", "INSTRUMENT", "HBSUPNDMSR"],
        correctIndex: 0,
        explanation: "IN→GA, ST→TL, RU→MZ, ME→CL, NT→RQ = GATLMZCLRQ.",
      },
    ],
  },
  {
    id: 1,
    unit: 2,
    shortTitle: 'Hill Cipher 2×2: "HILLCIPHER"',
    tag: "DEC/JAN '26 Q1a (7M) • NUMERICAL",
    isNumerical: true,
    emoji: "🔢",
    xp: 80,
    fullPrompt:
      'Obtain Ciphertext for the given plaintext "HILLCIPHER" by applying the Hill Cipher technique using key K = [[03, 02], [08, 05]].',
    visualizer: "hill-2x2",
    examNotes: {
      keyIdea:
        "Convert each 2-letter block to a column vector (A=0..Z=25), multiply by 2×2 key matrix K, and take mod 26.",
      points: [
        "Blocks: HI (7,8), LL (11,11), CI (2,8), PH (15,7), ER (4,17).",
        "Check invertibility: det(K) = 3×5 − 2×8 = 15 − 16 = −1 ≡ 25 (mod 26). Since gcd(25, 26) = 1, K is valid!",
        "First block HI: [3×7 + 2×8, 8×7 + 5×8] = [37, 96] ≡ [11, 18] (mod 26) → LS.",
      ],
      formulas: ["C = K · P mod 26", "P = K⁻¹ · C mod 26"],
    },
    quiz: [
      {
        prompt: "For K = [[3, 2], [8, 5]] and block HI (7, 8), what is the resulting ciphertext pair?",
        options: ["LS", "AB", "QR", "HI"],
        correctIndex: 0,
        explanation: "3(7)+2(8)=37≡11(L), 8(7)+5(8)=96≡18(S) → LS.",
      },
      {
        prompt: "When is a Hill Cipher key matrix K invertible modulo 26?",
        options: [
          "When det(K) = 0",
          "When gcd(det(K), 26) = 1",
          "When all entries are even",
          "Always, for any integers",
        ],
        correctIndex: 1,
        explanation: "det(K) must be coprime to 26 (not divisible by 2 or 13) so a modular inverse exists.",
      },
    ],
  },
  {
    id: 9,
    unit: 2,
    shortTitle: 'Hill Cipher 3×3: "PAYMOREMONEY"',
    tag: "QB NUMERICAL",
    isNumerical: true,
    emoji: "🧮",
    xp: 80,
    fullPrompt:
      'Explain the Hill Cipher and its mathematical basis. Numerical: Encrypt the plaintext "PAYMOREMONEY" using a 3×3 Hill cipher key matrix, showing all matrix operations modulo 26. Explain why Hill cipher is vulnerable to known-plaintext attack.',
    visualizer: "hill-3x3",
    examNotes: {
      keyIdea:
        "3×3 Hill Cipher processes 3 letters at a time, hiding single/digram frequencies, but its linearity makes it vulnerable to Known-Plaintext Attack!",
      points: [
        "Standard 3×3 Key: K = [[17,17,5], [21,18,21], [2,2,19]].",
        'Blocks of 3: PAY, MOR, EMO, NEY → "LNSHDLEWMTRW".',
        "Known-Plaintext Attack: Since C = K·P mod 26 is linear, if an attacker knows m linearly independent plaintext-ciphertext blocks (forming m×m matrices P and C), they compute K = C · P⁻¹ mod 26!",
      ],
      formulas: [
        "Encryption: C = K · P mod 26",
        "Known-Plaintext Attack: K = C · P⁻¹ mod 26",
      ],
    },
    quiz: [
      {
        prompt: "Why is the Hill Cipher vulnerable to a Known-Plaintext Attack?",
        options: [
          "It uses only 25 keys",
          "It is completely linear (C = K·P mod 26), so knowing m blocks lets an attacker solve K = C·P⁻¹ mod 26",
          "It only works on vowels",
          "It does not use modulo arithmetic",
        ],
        correctIndex: 1,
        explanation: "Linearity means m known plaintext-ciphertext vector pairs allow direct matrix inversion to recover K.",
      },
      {
        prompt: 'Using K = [[17,17,5],[21,18,21],[2,2,19]], what does the first trigram "PAY" (15,0,24) encrypt to?',
        options: ["LNS", "PAY", "XYZ", "RMW"],
        correctIndex: 0,
        explanation: "17(15)+17(0)+5(24)=375≡11(L), 21(15)+18(0)+21(24)=819≡13(N), 2(15)+2(0)+19(24)=486≡18(S) → LNS.",
      },
    ],
  },

  // UNIT 3
  {
    id: 4,
    unit: 3,
    shortTitle: "Simple XOR & One-Time Pad",
    tag: "DEC/JAN '26 Q2b (7M) + QB",
    isNumerical: false,
    emoji: "⚡",
    xp: 70,
    fullPrompt:
      "Describe simple XOR and One-Time Pad encryption techniques with an example, prove perfect secrecy, and discuss their practical difficulties/limitations.",
    visualizer: "otp-xor",
    examNotes: {
      keyIdea:
        "One-Time Pad (Vernam Cipher) achieves Shannon's Perfect Secrecy: P(M|C) = P(M) — ciphertext reveals ZERO information about plaintext!",
      points: [
        "XOR Encryption: C_i = P_i ⊕ K_i, Decryption: P_i = C_i ⊕ K_i (since A ⊕ B ⊕ B = A).",
        "Perfect Secrecy Proof: For any ciphertext C and any message M, there exists a unique key K = M ⊕ C. Since K is chosen uniformly at random, P(C|M) = 1/|K| is independent of M, so by Bayes' theorem P(M|C) = P(M).",
        "Practical Limitations: (1) Key must be truly random and at least as long as the message; (2) Secure key distribution of massive keys is impractical; (3) Never reuse a key! (C₁ ⊕ C₂ = M₁ ⊕ M₂).",
      ],
      formulas: [
        "C = M ⊕ K,  M = C ⊕ K",
        "Perfect Secrecy: P(M | C) = P(M)",
        "Key Reuse Leak: C₁ ⊕ C₂ = (M₁ ⊕ K) ⊕ (M₂ ⊕ K) = M₁ ⊕ M₂",
      ],
    },
    quiz: [
      {
        prompt: "What happens if you reuse the same One-Time Pad key K for two messages M₁ and M₂?",
        options: [
          "It becomes twice as secure",
          "C₁ ⊕ C₂ = M₁ ⊕ M₂, leaking information about both plaintexts",
          "Decryption becomes impossible",
          "The key automatically changes",
        ],
        correctIndex: 1,
        explanation: "K cancels out when XORing C₁ and C₂, breaking perfect secrecy.",
      },
      {
        prompt: "Which condition formally defines Perfect Secrecy (Shannon)?",
        options: ["P(M | C) = P(M)", "P(M | C) = 1", "K < M", "C = M"],
        correctIndex: 0,
        explanation: "Observing the ciphertext C does not change the attacker's posterior probability of M.",
      },
    ],
  },
  {
    id: 13,
    unit: 3,
    shortTitle: "Feistel Structure & Design Principles",
    tag: "QUESTION BANK",
    isNumerical: false,
    emoji: "🔀",
    xp: 70,
    fullPrompt:
      "Explain Traditional Block Cipher Structures (Feistel cipher structure) and list block cipher design principles (S-boxes, P-boxes, diffusion, and confusion).",
    visualizer: "feistel",
    examNotes: {
      keyIdea:
        "Feistel splits a block into Left (L) and Right (R) halves so the SAME circuit works for both encryption and decryption (just reverse the subkey order!).",
      points: [
        "Feistel Round: L_i = R_{i-1},  R_i = L_{i-1} ⊕ F(R_{i-1}, K_i).",
        "Confusion (Shannon): Makes the relationship between key and ciphertext as complex as possible (achieved via non-linear S-Boxes).",
        "Diffusion (Shannon): Spreads the influence of 1 plaintext bit across many ciphertext bits (achieved via P-Boxes / permutations).",
        "Avalanche Effect: Flipping 1 input bit should flip ~50% of output bits.",
      ],
      formulas: [
        "L_i = R_{i-1}",
        "R_i = L_{i-1} ⊕ F(R_{i-1}, K_i)",
      ],
    },
    quiz: [
      {
        prompt: "Which Shannon principle is primarily achieved using non-linear S-Boxes?",
        options: ["Diffusion", "Confusion", "Steganography", "Brute-force"],
        correctIndex: 1,
        explanation: "S-Boxes (substitution) create non-linear Confusion between the key and ciphertext.",
      },
      {
        prompt: "In a Feistel cipher, how do you decrypt a ciphertext?",
        options: [
          "Invert the round function F⁻¹",
          "Use the exact same structure with subkeys in reverse order (K_n down to K_1)",
          "Use a completely different algorithm",
          "Shift all bits right by 3",
        ],
        correctIndex: 1,
        explanation: "Because of the XOR and L/R swap, F doesn't even need to be invertible — just reverse the subkey schedule!",
      },
    ],
  },
  {
    id: 6,
    unit: 3,
    shortTitle: "DES Algorithm & Key Schedule",
    tag: "DEC/JAN '26 Q2c (6M) + QB",
    isNumerical: false,
    emoji: "🏰",
    xp: 80,
    fullPrompt:
      "With a block diagram, explain the various steps involved in encryption, round structure, and key generation of the Data Encryption Standard (DES) algorithm, and discuss the strength of DES.",
    visualizer: "des",
    examNotes: {
      keyIdea:
        "DES encrypts 64-bit plaintext blocks using 16 Feistel rounds and a 56-bit effective key (from 64 bits with 8 parity bits).",
      points: [
        "Encryption Pipeline: 64-bit Plaintext → IP → 16 Feistel Rounds → 32-bit Swap → IP⁻¹ → 64-bit Ciphertext.",
        "Single Round F(R, K_i): Expansion E (32→48 bits) → XOR with 48-bit K_i → 8 S-Boxes (48→32 bits, 6-in/4-out each) → P-Box Permutation (32 bits).",
        "Key Generation: 64-bit Key → PC-1 (drops 8 parity bits → 56 bits) → Split C₀, D₀ (28 bits each) → Left Circular Shifts (1 bit in rounds 1,2,9,16; 2 bits otherwise) → PC-2 (56→48-bit subkey K_i).",
        "Strength of DES: 56-bit key = 2⁵⁶ ≈ 7.2×10¹⁶ keys — too small against modern hardware (EFF Deep Crack broke it in <24 hours in 1998). Replaced by 3DES and AES.",
      ],
      formulas: [
        "Block size: 64 bits | Effective Key: 56 bits | Subkey: 48 bits | Rounds: 16",
      ],
    },
    quiz: [
      {
        prompt: "What is the effective key size of DES after PC-1 removes the 8 parity bits?",
        options: ["48 bits", "56 bits", "64 bits", "128 bits"],
        correctIndex: 1,
        explanation: "DES takes a 64-bit input key, drops 8 parity bits in PC-1, leaving a 56-bit effective key.",
      },
      {
        prompt: "Inside DES's round function F, what happens right after Expansion E (32→48 bits) and XOR with K_i?",
        options: [
          "Initial Permutation (IP)",
          "8 S-Boxes compress 48 bits back down to 32 bits",
          "PC-2 permutation",
          "32-bit swap",
        ],
        correctIndex: 1,
        explanation: "Each of the 8 S-boxes maps a 6-bit input to a 4-bit output, reducing 48 bits back to 32 bits.",
      },
    ],
  },
];
