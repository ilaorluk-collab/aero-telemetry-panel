export type DialSpec = {
  id: string;
  min: number;
  max: number;
  start: number;
  end: number;
  minor: number;
  major: number;
  red?: [number, number];
  mark?: number;
  unit?: string;
  font?: number;
  label: (v: number) => string;
};

export const DIALS: Record<"asi" | "rpm" | "map" | "vario" | "fuel" | "water" | "oil", DialSpec> = {
  asi: {
    id: "asi",
    min: 0,
    max: 800,
    start: -120,
    end: 120,
    minor: 20,
    major: 100,
    red: [640, 800],
    unit: "км/ч ×100",
    font: 12,
    label: (v) => String(v / 100)
  },
  rpm: {
    id: "rpm",
    min: 0,
    max: 3000,
    start: -120,
    end: 120,
    minor: 100,
    major: 500,
    red: [2700, 3000],
    unit: "об/мин ×100",
    font: 12,
    label: (v) => String(v / 100)
  },
  map: {
    id: "map",
    min: 0.4,
    max: 1.8,
    start: -120,
    end: 120,
    minor: 0.1,
    major: 0.2,
    red: [1.4, 1.8],
    unit: "ата",
    font: 11,
    label: (v) => v.toFixed(1)
  },
  vario: {
    id: "vario",
    min: -30,
    max: 30,
    start: -120,
    end: 120,
    minor: 5,
    major: 10,
    unit: "м/с",
    font: 11,
    label: (v) => (v > 0 ? `+${v}` : String(v))
  },
  fuel: {
    id: "fuel",
    min: 0,
    max: 100,
    start: -120,
    end: 120,
    minor: 25,
    major: 50,
    red: [0, 20],
    font: 22,
    label: (v) => String(v)
  },
  water: {
    id: "water",
    min: 0,
    max: 150,
    start: -120,
    end: 120,
    minor: 25,
    major: 50,
    red: [115, 150],
    font: 20,
    label: (v) => String(v)
  },
  oil: {
    id: "oil",
    min: 0,
    max: 150,
    start: -120,
    end: 120,
    minor: 25,
    major: 50,
    red: [115, 150],
    font: 20,
    label: (v) => String(v)
  }
};
