const products = [
  {
    id: 1,
    name: "Structured Wool Blazer",
    slug: "structured-wool-blazer",
    category: "Women",
    subcategory: "Tailoring",
    price: 189,
    oldPrice: null,
    currency: "$",
    images: [
      "https://images.dkcompanyshop.com/3915_3077adb8-eeee-42c0-aca4-9f03549af343",
      "https://splashboutique.fbitsstatic.net/img/b/03382c97-c737-4327-8d7c-b90cc3317e0d.png",
    ],
    description:
      "A softly structured wool blazer defined by clean tailoring, balanced proportions and an understated finish.",
    sizes: ["XS", "S", "M", "L", "XL"],
    colors: ["Espresso", "Charcoal"],
    stock: 18,
    featured: true,
    bestseller: true,
    newArrival: true,
  },

  {
    id: 2,
    name: "Relaxed Cashmere Knit",
    slug: "relaxed-cashmere-knit",
    category: "Women",
    subcategory: "Knitwear",
    price: 159,
    oldPrice: null,
    currency: "$",
    images: [
      "https://i.pinimg.com/736x/93/f1/df/93f1dfcbaea6255a83e0d14f74a4b4d8.jpg",
      "https://i.pinimg.com/736x/07/88/69/0788699af5e2db0d3bd70cb43d4c3c8c.jpg",
    ],
    description:
      "An effortless cashmere knit with a relaxed silhouette designed for quiet everyday layering.",
    sizes: ["XS", "S", "M", "L"],
    colors: ["Oat", "Cream", "Black"],
    stock: 26,
    featured: true,
    bestseller: false,
    newArrival: true,
  },

  {
    id: 3,
    name: "Tailored Wool Trousers",
    slug: "tailored-wool-trousers",
    category: "Women",
    subcategory: "Trousers",
    price: 129,
    oldPrice: null,
    currency: "$",
    images: [
      "https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?auto=format&fit=crop&w=1200&q=85",
      "https://images.unsplash.com/photo-1506629905607-d9b1f37c4f6c?auto=format&fit=crop&w=1200&q=85",
    ],
    description:
      "Refined wool trousers with a straight, elongated profile and a cleanly pressed finish.",
    sizes: ["XS", "S", "M", "L", "XL"],
    colors: ["Black", "Stone"],
    stock: 31,
    featured: false,
    bestseller: true,
    newArrival: false,
  },

  {
    id: 4,
    name: "Double-Faced Coat",
    slug: "double-faced-coat",
    category: "Women",
    subcategory: "Outerwear",
    price: 289,
    oldPrice: 329,
    currency: "$",
    images: [
      "https://images.unsplash.com/photo-1544022613-e87ca75a784a?auto=format&fit=crop&w=1200&q=85",
      "https://images.unsplash.com/photo-1539533018447-63fcce2678e3?auto=format&fit=crop&w=1200&q=85",
    ],
    description:
      "A double-faced wool coat with an elongated silhouette and a softly defined shoulder.",
    sizes: ["S", "M", "L"],
    colors: ["Camel", "Dark Brown"],
    stock: 9,
    featured: true,
    bestseller: true,
    newArrival: false,
  },

  {
    id: 5,
    name: "Minimal Leather Tote",
    slug: "minimal-leather-tote",
    category: "Accessories",
    subcategory: "Bags",
    price: 179,
    oldPrice: null,
    currency: "$",
    images: [
      "https://francescobiasia.com/cdn/shop/files/8054942858078_original_ADV.jpg?v=1757427835&width=1500",
      "https://i.pinimg.com/736x/42/8f/9a/428f9a17d3bce9fc5cae1e1c1b0d5fcb.jpg",
    ],
    description:
      "A spacious leather tote with minimal detailing and a versatile everyday silhouette.",
    sizes: ["One Size"],
    colors: ["Black", "Deep Brown"],
    stock: 14,
    featured: true,
    bestseller: true,
    newArrival: false,
  },

  {
    id: 6,
    name: "Fine Merino Polo",
    slug: "fine-merino-polo",
    category: "Men",
    subcategory: "Knitwear",
    price: 119,
    oldPrice: null,
    currency: "$",
    images: [
      "https://images.unsplash.com/photo-1617127365659-c47fa864d8bc?auto=format&fit=crop&w=1200&q=85",
      "https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?auto=format&fit=crop&w=1200&q=85",
    ],
    description:
      "A fine merino polo with a relaxed fit, clean collar and softly textured finish.",
    sizes: ["S", "M", "L", "XL"],
    colors: ["Mocha", "Black", "Ecru"],
    stock: 22,
    featured: false,
    bestseller: false,
    newArrival: true,
  },

  {
    id: 7,
    name: "Relaxed Tailored Jacket",
    slug: "relaxed-tailored-jacket",
    category: "Men",
    subcategory: "Tailoring",
    price: 219,
    oldPrice: null,
    currency: "$",
    images: [
      "https://images.unsplash.com/photo-1610652492500-ded49ceeb378?auto=format&fit=crop&w=1200&q=85",
      "https://images.unsplash.com/photo-1598808503746-f34c53b9323e?auto=format&fit=crop&w=1200&q=85",
    ],
    description:
      "A contemporary tailored jacket balancing relaxed construction with precise proportions.",
    sizes: ["S", "M", "L", "XL"],
    colors: ["Charcoal", "Espresso"],
    stock: 16,
    featured: true,
    bestseller: false,
    newArrival: true,
  },

  {
    id: 8,
    name: "Straight Wool Trousers",
    slug: "straight-wool-trousers",
    category: "Men",
    subcategory: "Trousers",
    price: 139,
    oldPrice: null,
    currency: "$",
    images: [
      "https://images.unsplash.com/photo-1593032465175-481ac7f401a0?auto=format&fit=crop&w=1200&q=85",
      "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=1200&q=85",
    ],
    description:
      "Straight-cut wool trousers with a refined drape and minimal construction.",
    sizes: ["S", "M", "L", "XL"],
    colors: ["Black", "Charcoal"],
    stock: 28,
    featured: false,
    bestseller: true,
    newArrival: false,
  },

  {
    id: 9,
    name: "Soft Leather Shoulder Bag",
    slug: "soft-leather-shoulder-bag",
    category: "Accessories",
    subcategory: "Bags",
    price: 165,
    oldPrice: 195,
    currency: "$",
    images: [
      "https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=1200&q=85",
      "https://images.unsplash.com/photo-1566150905458-1bf1fc113f0d?auto=format&fit=crop&w=1200&q=85",
    ],
    description:
      "A softly shaped shoulder bag crafted for understated daily use.",
    sizes: ["One Size"],
    colors: ["Black", "Chocolate"],
    stock: 11,
    featured: false,
    bestseller: true,
    newArrival: false,
  },

  {
    id: 10,
    name: "Fine Ribbed Scarf",
    slug: "fine-ribbed-scarf",
    category: "Accessories",
    subcategory: "Scarves",
    price: 69,
    oldPrice: null,
    currency: "$",
    images: [
      "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=1200&q=85",
      "https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=1200&q=85",
    ],
    description:
      "A lightweight ribbed scarf designed as a quiet finishing layer throughout the season.",
    sizes: ["One Size"],
    colors: ["Oat", "Charcoal", "Espresso"],
    stock: 42,
    featured: false,
    bestseller: false,
    newArrival: true,
  },

  {
    id: 11,
    name: "Longline Minimal Coat",
    slug: "longline-minimal-coat",
    category: "Men",
    subcategory: "Outerwear",
    price: 309,
    oldPrice: null,
    currency: "$",
    images: [
      "https://images.unsplash.com/photo-1551028719-00167b16eac5?auto=format&fit=crop&w=1200&q=85",
      "https://images.unsplash.com/photo-1596755389378-c31d21fd1273?auto=format&fit=crop&w=1200&q=85",
    ],
    description:
      "A longline coat with a restrained silhouette, clean front and softly structured shoulders.",
    sizes: ["M", "L", "XL"],
    colors: ["Black", "Stone"],
    stock: 7,
    featured: true,
    bestseller: true,
    newArrival: false,
  },

  {
    id: 12,
    name: "Essential Cotton Shirt",
    slug: "essential-cotton-shirt",
    category: "Women",
    subcategory: "Shirts",
    price: 89,
    oldPrice: null,
    currency: "$",
    images: [
      "https://images.unsplash.com/photo-1603252110481-7ba873bf42ab?auto=format&fit=crop&w=1200&q=85",
      "https://images.unsplash.com/photo-1605763240000-7e93b172d754?auto=format&fit=crop&w=1200&q=85",
    ],
    description:
      "A clean cotton shirt with an understated drape and everyday versatility.",
    sizes: ["XS", "S", "M", "L", "XL"],
    colors: ["White", "Stone"],
    stock: 35,
    featured: false,
    bestseller: true,
    newArrival: false,
  },
];

/* ========================================
   Product Helpers
   ======================================== */

export const getProductBySlug = (slug) => {
  return products.find(
    (product) => product.slug === slug
  );
};

/*
  Categories such as "Outerwear" are editorial
  categories built from product subcategories.
*/

export const getProductsByCategory = (category) => {
  if (!category || category === "all") {
    return products;
  }

  const normalizedCategory = category
    .trim()
    .toLowerCase();

  return products.filter((product) => {
    const mainCategory = product.category.toLowerCase();
    const productSubcategory =
      product.subcategory?.toLowerCase();

    return (
      mainCategory === normalizedCategory ||
      productSubcategory === normalizedCategory
    );
  });
};

export const getProductsBySubcategory = (
  subcategory
) => {
  if (!subcategory || subcategory === "all") {
    return products;
  }

  const normalizedSubcategory =
    subcategory.trim().toLowerCase();

  return products.filter(
    (product) =>
      product.subcategory?.toLowerCase() ===
      normalizedSubcategory
  );
};

export const getFeaturedProducts = () => {
  return products.filter(
    (product) => product.featured
  );
};

export const getNewArrivals = () => {
  return products.filter(
    (product) => product.newArrival
  );
};

export const getBestSellers = () => {
  return products.filter(
    (product) => product.bestseller
  );
};

export const getProductsByGender = (gender) => {
  if (!gender || gender === "all") {
    return products;
  }

  const normalizedGender =
    gender.trim().toLowerCase();

  return products.filter(
    (product) =>
      product.category.toLowerCase() ===
      normalizedGender
  );
};

export default products;