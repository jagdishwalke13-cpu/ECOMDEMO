export interface Product {
    id: string;
    title: string;
    price: number;
    originalPrice?: number;
    image: string;
    isNew?: boolean;
    isSale?: boolean;
    isBestseller?: boolean;
  }
  
  export const TRENDING_PRODUCTS: Product[] = [
    {
      id: "p1",
      title: "Midnight Plum Anarkali",
      price: 4500,
      image: "/images/plum_anarkali.png",
      isBestseller: true,
    },
    {
      id: "p2",
      title: "Champagne Zari Saree",
      price: 8200,
      image: "/images/champagne_saree.png",
      isNew: true,
    },
    {
      id: "p3",
      title: "Dusty Rose Satin Wrap",
      price: 2400,
      originalPrice: 3200,
      image: "/images/satin_wrap.png",
      isSale: true,
    },
    {
      id: "p4",
      title: "Ivory Embroidered Kurti",
      price: 1800,
      image: "/images/ivory_kurti.png",
    },
    {
      id: "p5",
      title: "Charcoal Denims",
      price: 2100,
      image: "/images/charcoal_jeans.png",
    },
    {
      id: "p6",
      title: "Gold Foil Print Lehenga",
      price: 12500,
      image: "/images/gold_lehenga.png",
      isNew: true,
    }
  ];
  

  export const FLASH_SALE_PRODUCTS: Product[] = [
    {
      id: "fs1",
      title: "Floral Printed Tunic",
      price: 999,
      originalPrice: 2499,
      image: "/images/printed_tunic.png",
    },
    {
      id: "fs2",
      title: "Silk Blend Midi Dress",
      price: 1499,
      originalPrice: 3999,
      image: "/images/midi_dress.png",
    },
    {
      id: "fs3",
      title: "Classic Cotton Saree",
      price: 1899,
      originalPrice: 4500,
      image: "/images/champagne_saree.png",
    },
    {
      id: "fs4",
      title: "Embellished Clutch",
      price: 599,
      originalPrice: 1599,
      image: "/images/embroidered_clutch.png",
    }
  ];
  
  export const CATEGORIES = [
    { name: "Kurties", image: "/images/ivory_kurti.png" },
    { name: "Lehengas", image: "/images/gold_lehenga.png" },
    { name: "Western Tops", image: "/images/printed_tunic.png" },
    { name: "Jeans", image: "/images/charcoal_jeans.png" },
    { name: "Dresses", image: "/images/satin_wrap.png" },
    { name: "Sarees", image: "/images/champagne_saree.png" },
  ];
