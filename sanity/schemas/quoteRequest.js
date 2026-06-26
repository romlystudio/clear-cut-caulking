export default {
  name: "quoteRequest",
  title: "Quote Requests",
  type: "document",
  fields: [
    { name: "full_name", title: "Full Name", type: "string" },
    { name: "phone", title: "Phone", type: "string" },
    { name: "email", title: "Email", type: "string" },
    { name: "suburb", title: "Suburb", type: "string" },
    { name: "service_needed", title: "Service Needed", type: "string" },
    { name: "property_type", title: "Property Type", type: "string" },
    { name: "preferred_contact", title: "Preferred Contact", type: "string" },
    { name: "message", title: "Message", type: "text" },
    { name: "photo_names", title: "Photo Names", type: "array", of: [{ type: "string" }] },
    { name: "createdAt", title: "Created At", type: "datetime" },
  ],
};
