/** URL-safe id for a section heading: "Global e-commerce marketing" → "global-e-commerce-marketing". */
export function sectionId(text: string) {
  return text
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}
