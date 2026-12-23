export type Dish = { id: string; name: string; group: string; price: number; text: string; has: string[]; taste: [string, number][] };

const t = (fresh: number, rich: number, heat: number): [string, number][] => [["Fresh", fresh], ["Rich", rich], ["Heat", heat]];

export const dishes: Dish[] = [
  { id: "salmon-nigiri", name: "Salmon nigiri", group: "Nigiri", price: 6, text: "Two pieces of salmon over warm seasoned rice.", has: ["Salmon", "Sushi rice", "Wasabi"], taste: t(4, 3, 1) },
  { id: "tuna-nigiri", name: "Tuna nigiri", group: "Nigiri", price: 7, text: "Two pieces of lean red tuna, brushed with soy.", has: ["Tuna", "Sushi rice", "Soy glaze"], taste: t(5, 2, 1) },
  { id: "ebi-nigiri", name: "Shrimp nigiri", group: "Nigiri", price: 6, text: "Butterflied shrimp over rice with a squeeze of lemon.", has: ["Shrimp", "Sushi rice", "Lemon"], taste: t(4, 2, 1) },
  { id: "tamago", name: "Tamago", group: "Nigiri", price: 5, text: "Sweet layered omelette tied to rice with a band of nori.", has: ["Egg", "Mirin", "Nori"], taste: t(2, 3, 1) },
  { id: "yellowtail", name: "Yellowtail nigiri", group: "Nigiri", price: 8, text: "Buttery yellowtail with a little spring onion.", has: ["Yellowtail","Sushi rice","Spring onion"], taste: t(4, 3, 1) },
  { id: "eel", name: "Eel nigiri", group: "Nigiri", price: 8, text: "Grilled eel glazed with sweet soy and sesame.", has: ["Eel","Sushi rice","Sesame"], taste: t(1, 5, 1) },
  { id: "scallop", name: "Scallop nigiri", group: "Nigiri", price: 9, text: "Scored scallop, sweet and soft, with a touch of yuzu.", has: ["Scallop","Sushi rice","Yuzu"], taste: t(5, 3, 1) },
  { id: "mackerel", name: "Mackerel nigiri", group: "Nigiri", price: 7, text: "Cured mackerel topped with grated ginger.", has: ["Mackerel","Ginger","Sushi rice"], taste: t(3, 4, 2) },
  { id: "maki", name: "Cucumber maki", group: "Rolls", price: 5, text: "Six small rolls with crisp cucumber and sesame.", has: ["Cucumber", "Sesame", "Nori"], taste: t(5, 1, 1) },
  { id: "california", name: "California roll", group: "Rolls", price: 9, text: "Crab, avocado and cucumber with roe on the outside.", has: ["Crab", "Avocado", "Roe"], taste: t(3, 3, 1) },
  { id: "spicy-tuna", name: "Spicy tuna roll", group: "Rolls", price: 10, text: "Chopped tuna with chili mayo and spring onion.", has: ["Tuna", "Chili mayo", "Spring onion"], taste: t(3, 4, 4) },
  { id: "dragon", name: "Dragon roll", group: "Rolls", price: 13, text: "Shrimp tempura inside, avocado and eel sauce on top.", has: ["Shrimp tempura", "Avocado", "Eel sauce"], taste: t(2, 5, 1) },
  { id: "rainbow", name: "Rainbow roll", group: "Rolls", price: 14, text: "Six pieces wrapped in tuna, salmon and avocado.", has: ["Tuna","Salmon","Avocado"], taste: t(4, 4, 1) },
  { id: "tempura-roll", name: "Shrimp tempura roll", group: "Rolls", price: 11, text: "Crisp shrimp tempura and cucumber with sesame.", has: ["Shrimp","Cucumber","Sesame"], taste: t(2, 4, 1) },
  { id: "salmon-avocado", name: "Salmon avocado roll", group: "Rolls", price: 10, text: "Six pieces of salmon and ripe avocado.", has: ["Salmon","Avocado","Nori"], taste: t(4, 3, 1) },
  { id: "sashimi", name: "Sashimi plate", group: "Plates", price: 14, text: "Six slices of salmon and tuna with daikon and shiso.", has: ["Salmon", "Tuna", "Daikon"], taste: t(5, 3, 1) },
  { id: "gyoza", name: "Gyoza", group: "Plates", price: 8, text: "Five pan-seared pork and cabbage dumplings.", has: ["Pork", "Cabbage", "Ginger"], taste: t(2, 4, 2) },
  { id: "edamame", name: "Edamame", group: "Plates", price: 4, text: "Warm soybeans in the pod with sea salt.", has: ["Soybeans", "Sea salt"], taste: t(4, 1, 1) },
  { id: "miso", name: "Miso soup", group: "Plates", price: 4, text: "White miso broth with tofu and wakame.", has: ["Miso","Tofu","Wakame"], taste: t(2, 3, 1) },
  { id: "wakame", name: "Seaweed salad", group: "Plates", price: 6, text: "Cold wakame with sesame and rice vinegar.", has: ["Wakame","Sesame","Rice vinegar"], taste: t(5, 1, 1) },
  { id: "karaage", name: "Chicken karaage", group: "Plates", price: 9, text: "Fried marinated chicken with lemon.", has: ["Chicken","Ginger","Lemon"], taste: t(2, 4, 2) },
  { id: "mochi", name: "Mochi", group: "Sweet", price: 6, text: "Three soft rice cakes filled with ice cream.", has: ["Rice flour", "Ice cream", "Matcha"], taste: t(3, 3, 1) },
  { id: "dorayaki", name: "Dorayaki", group: "Sweet", price: 6, text: "Two soft pancakes filled with red bean.", has: ["Red bean","Egg","Honey"], taste: t(1, 3, 1) },
  { id: "matcha-cake", name: "Matcha cheesecake", group: "Sweet", price: 7, text: "A creamy slice with a dark cookie crust.", has: ["Matcha","Cream cheese","Cookie"], taste: t(2, 4, 1) },
];
