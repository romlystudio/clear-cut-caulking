export default {
  name: "siteSettings",
  title: "Site Settings",
  type: "document",
  fields: [
    { name: "businessName", title: "Business Name", type: "string", initialValue: "Clear Cut Caulk" },
    { name: "phone", title: "Phone", type: "string" },
    { name: "email", title: "Email", type: "string" },
    { name: "instagram", title: "Instagram URL", type: "url" },
    { name: "facebook", title: "Facebook URL", type: "url" },
    { name: "serviceArea", title: "Service Area", type: "string", initialValue: "Greater Melbourne, VIC" },
    { name: "logo", title: "Logo", type: "image", options: { hotspot: true } },
  ],
};
