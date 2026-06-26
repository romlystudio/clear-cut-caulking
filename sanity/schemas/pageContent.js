export default {
  name: "pageContent",
  title: "Page Content",
  type: "document",
  fields: [
    { name: "page", title: "Page", type: "string", options: { list: ["Home", "Services", "Gallery", "Contact"] } },
    { name: "heroLabel", title: "Hero Label", type: "string" },
    { name: "heroTitle", title: "Hero Title", type: "string" },
    { name: "heroDescription", title: "Hero Description", type: "text" },
    { name: "seoTitle", title: "SEO Title", type: "string" },
    { name: "seoDescription", title: "SEO Description", type: "text" },
  ],
};
