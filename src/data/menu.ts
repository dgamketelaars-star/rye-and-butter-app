import catBread from "@/assets/cat-bread.jpg";
import catPastries from "@/assets/cat-pastries.jpg";
import catSavories from "@/assets/cat-savories.jpg";
import catCakes from "@/assets/cat-cakes.jpg";
import white from "@/assets/prod-white-bread.jpg";
import wheat from "@/assets/prod-wheat-bread.jpg";
import multi from "@/assets/prod-multigrain.jpg";
import baguette from "@/assets/prod-baguette.jpg";
import croissant from "@/assets/prod-croissant.jpg";
import muffin from "@/assets/prod-muffin.jpg";

export const BAKERY = "Rye & Butter";
export const CUSTOMER = "Jack";

export const categories = [
  { id: "bread", name: "Bread", image: catBread },
  { id: "pastries", name: "Pastries", image: catPastries },
  { id: "savouries", name: "Savouries", image: catSavories },
  { id: "cakes", name: "Cakes", image: catCakes },
] as const;

export type CategoryId = (typeof categories)[number]["id"];

export type Product = { id: string; name: string; description: string; price: number; image: string; category: CategoryId };

export const products: Product[] = [
  { id: "white", name: "White bread", description: "Soft, classic white loaf for everyday sandwiches.", price: 3.5, image: white, category: "bread" },
  { id: "wheat", name: "Whole wheat bread", description: "Hearty whole wheat loaf with a fuller taste.", price: 3.75, image: wheat, category: "bread" },
  { id: "multigrain", name: "Multigrain bread", description: "A wholesome blend of grains and seeds for extra bite.", price: 4.5, image: multi, category: "bread" },
  { id: "baguette", name: "Baguette", description: "Crisp crust, open crumb. Baked three times a day.", price: 2.25, image: baguette, category: "bread" },
  { id: "croissant", name: "Butter croissant", description: "Flaky, buttery layers made with French butter.", price: 2.75, image: croissant, category: "pastries" },
  { id: "pastry-box", name: "Morning pastry box", description: "Six assorted croissants and pastries to share.", price: 14.5, image: catPastries, category: "pastries" },
  { id: "quiche", name: "Quiche & savoury slices", description: "Seasonal quiche and stuffed flatbread slices.", price: 4.25, image: catSavories, category: "savouries" },
  { id: "muffin", name: "Chocolate muffin", description: "Rich chocolate flavour with dark chocolate chunks.", price: 3.0, image: muffin, category: "cakes" },
  { id: "cheesecake", name: "Berry cheesecake slice", description: "Creamy vanilla cheesecake topped with fresh berries.", price: 4.75, image: catCakes, category: "cakes" },
];

export const euro = (n: number) => new Intl.NumberFormat("en-IE", { style: "currency", currency: "EUR" }).format(n);
