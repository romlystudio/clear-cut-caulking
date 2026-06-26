export default {
  name: "service",
  title: "Services",
  type: "document",
  fields: [
    { name: "title", title: "Title", type: "string" },
    { name: "tag", title: "Tag", type: "string" },
    { name: "description", title: "Description", type: "text" },
    { name: "whyItMatters", title: "Why It Matters", type: "text" },
    { name: "benefit", title: "Benefit", type: "text" },
    { name: "image", title: "Image", type: "image", options: { hotspot: true } },
    { name: "order", title: "Order", type: "number" },
  ],
};
