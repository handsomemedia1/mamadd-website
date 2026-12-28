/** The address of a dish on the menu page, for example "Jollof Rice" -> "jollof-rice". */
export const dishSlug = (name: string) => name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
