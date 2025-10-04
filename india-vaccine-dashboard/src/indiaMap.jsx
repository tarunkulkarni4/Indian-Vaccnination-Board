// map-style layout using compact rectangles positioned to roughly resemble India's silhouette
const indiaMap = [
  // Northern / Northwest
  { code: "JK", name: "Jammu & Kashmir", x: 360, y: 6, w: 70, h: 44 },
  { code: "HP", name: "Himachal Pradesh", x: 350, y: 64, w: 68, h: 44 },
  { code: "PB", name: "Punjab", x: 300, y: 92, w: 68, h: 44 },
  { code: "HR", name: "Haryana", x: 370, y: 110, w: 60, h: 40 },
  { code: "DL", name: "Delhi", x: 430, y: 120, w: 48, h: 36 },

  // West
  { code: "RJ", name: "Rajasthan", x: 180, y: 110, w: 120, h: 72 },
  { code: "GJ", name: "Gujarat", x: 120, y: 200, w: 100, h: 64 },

  // Central belt
  { code: "MP", name: "Madhya Pradesh", x: 280, y: 160, w: 100, h: 64 },
  { code: "UP", name: "Uttar Pradesh", x: 420, y: 160, w: 120, h: 64 },

  // West-central / South-west
  { code: "MH", name: "Maharashtra", x: 300, y: 240, w: 120, h: 72 },
  { code: "KA", name: "Karnataka", x: 320, y: 320, w: 100, h: 64 },
  { code: "GA", name: "Goa", x: 260, y: 320, w: 56, h: 40 },

  // East / Northeast cluster
  { code: "BR", name: "Bihar", x: 540, y: 140, w: 96, h: 56 },
  { code: "JH", name: "Jharkhand", x: 610, y: 190, w: 68, h: 48 },
  { code: "WB", name: "West Bengal", x: 700, y: 170, w: 120, h: 64 },
  { code: "OR", name: "Odisha", x: 620, y: 250, w: 92, h: 56 },

  // Deccan / South-central
  { code: "TG", name: "Telangana", x: 420, y: 260, w: 88, h: 56 },
  { code: "AP", name: "Andhra Pradesh", x: 520, y: 300, w: 104, h: 60 },

  // South
  { code: "TN", name: "Tamil Nadu", x: 420, y: 360, w: 120, h: 64 },
  { code: "KL", name: "Kerala", x: 360, y: 420, w: 80, h: 56 },

  // Northeast micro states
  { code: "AS", name: "Assam", x: 760, y: 80, w: 120, h: 64 },
  { code: "NL", name: "Nagaland", x: 720, y: 120, w: 56, h: 40 },
  { code: "SK", name: "Sikkim", x: 660, y: 120, w: 56, h: 36 },
  { code: "ML", name: "Meghalaya", x: 700, y: 220, w: 84, h: 44 },
  { code: "TR", name: "Tripura", x: 750, y: 200, w: 56, h: 44 },
  { code: "MN", name: "Manipur", x: 720, y: 160, w: 56, h: 44 },
  { code: "MZ", name: "Mizoram", x: 760, y: 200, w: 56, h: 44 },

  // small union / territories (placeholders)
  { code: "PB", name: "Punjab", x: 300, y: 92, w: 68, h: 44 },
];

export default indiaMap;
