export type Medicine = {
  id: string;
  name: string;
  description: string;
  price: number;
  stock: number;
};

export const medicines: Medicine[] = [
  {
    id: "crocin-500",
    name: "Crocin 500mg",
    description: "Used for fever and mild pain relief. Fast-acting paracetamol tablet.",
    price: 50,
    stock: 25,
  },
  {
    id: "vicks",
    name: "Vicks Vaporub",
    description: "Provides relief from cold, cough, and nasal congestion.",
    price: 80,
    stock: 15,
  },
  {
    id: "azithromycin-250",
    name: "Azithromycin 250mg",
    description: "Antibiotic used for bacterial infections (only with prescription).",
    price: 120,
    stock: 10,
  },
  {
    id: "ors",
    name: "ORS Sachet",
    description: "Prevents dehydration and restores electrolytes.",
    price: 20,
    stock: 40,
  },
  {
    id: "protein",
    name: "Protein Powder",
    description: "Nutritional supplement for muscle recovery and strength.",
    price: 500,
    stock: 8,
  },
];

export const DELIVERY_FEE = 35;
