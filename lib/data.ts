export interface Product {
  id: string;
  name: string;
  category: string;
  image: string;
}

export const productsData: Product[] = [
  // Grid 1 Products (3 columns)
  {
    id: "monarch-trunk-case",
    name: "The Monarch Trunk Case",
    category: "Trunk Cases",
    image: "/images/prod-box1.png",
  },
  {
    id: "chrysalis-open-chest",
    name: "Chrysalis Open Chest",
    category: "Display Chests",
    image: "/images/product-box-open.png",
  },
  {
    id: "elysian-display-stand",
    name: "Elysian Display Stand",
    category: "Display Stands",
    image: "/images/product-stand.png",
  },

  // Grid 2 Products (Uneven vertical columns)
  {
    id: "classic-cuff-box",
    name: "Classic Cuff Box",
    category: "Trunk Cases",
    image: "/images/product-box-open.png",
  },
  {
    id: "aura-presentation-bag",
    name: "Aura Presentation Bag",
    category: "Gifting Carriers",
    image: "/images/product-bag.png",
  },
  {
    id: "tall-silhouette-stand",
    name: "The Tall Silhouette Stand",
    category: "Display Stands",
    image: "/images/product-stand.png",
  },
  {
    id: "velvet-ring-pod",
    name: "Velvet Ring Pod",
    category: "Ring Boxes",
    image: "/images/product-box.png",
  },
  {
    id: "signature-mannequin-bust",
    name: "Signature Mannequin Bust",
    category: "Display Busts",
    image: "/images/product-bust.png",
  },
  {
    id: "artisan-gifting-carrier",
    name: "Artisan Gifting Carrier",
    category: "Gifting Carriers",
    image: "/images/product-bag.png",
  },
];
