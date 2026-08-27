const categories = [
  {
    id: 1,
    name: "Women",
    slug: "women",
    path: "/category/women",
    eyebrow: "01 / Women",
    description:
      "Refined silhouettes shaped around movement and modern living.",
    image:
      "https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=1600&q=85",
    featured: true,
  },

  {
    id: 2,
    name: "Men",
    slug: "men",
    path: "/category/men",
    eyebrow: "02 / Men",
    description:
      "Quiet tailoring, considered layers and effortless proportions.",
    image:
      "https://images.unsplash.com/photo-1490578474895-699cd4e2cf59?auto=format&fit=crop&w=1600&q=85",
    featured: false,
  },

  {
    id: 3,
    name: "Outerwear",
    slug: "outerwear",
    path: "/category/outerwear",
    eyebrow: "03 / Outerwear",
    description:
      "Structured layers designed to carry the season.",
    image:
      "https://images.unsplash.com/photo-1543076447-215ad9ba6923?auto=format&fit=crop&w=1600&q=85",
    featured: false,
  },

  {
    id: 4,
    name: "Accessories",
    slug: "accessories",
    path: "/category/accessories",
    eyebrow: "04 / Accessories",
    description:
      "Minimal finishing pieces with purpose and character.",
    image:
      "https://images.unsplash.com/photo-1492707892479-7bc8d5a4ee93?auto=format&fit=crop&w=1600&q=85",
    featured: false,
  },
];

export const getCategoryBySlug = (slug) => {
  return categories.find((category) => category.slug === slug);
};

export default categories;