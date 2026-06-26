export default {
  name: "galleryItem",
  title: "Gallery Items",
  type: "document",
  fields: [
    { name: "title", title: "Title", type: "string" },
    { name: "category", title: "Category", type: "string", options: { list: ["External", "Internal", "Brick", "Concrete", "Wet Areas"] } },
    { name: "image", title: "Image", type: "image", options: { hotspot: true } },
    { name: "description", title: "Description", type: "text" },
    { name: "order", title: "Order", type: "number" },
  ],
};
