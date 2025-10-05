export const ITEM_TYPES = {
  BOOK: "BOOK",
  JOURNAL: "JOURNAL",
  COMIC: "COMIC",
};

export const STATUS_OPTIONS = [
  "AVAILABLE",
  "BORROWED",
  "RESERVED",
  "LOST",
  "MAINTENANCE",
];

// Field metadata per type (basic + specific)
export const BASE_FIELDS = [
  { name: "title", label: "Title", type: "text", required: true },
  { name: "author", label: "Author", type: "text", required: true },
  { name: "category", label: "Category", type: "text" },
  { name: "publishYear", label: "Publish Year", type: "number" },
  { name: "isbn", label: "ISBN", type: "text" },
  { name: "publisher", label: "Publisher", type: "text" },
  { name: "status", label: "Status", type: "select", options: STATUS_OPTIONS },
  { name: "coverImage", label: "Cover Image URL", type: "text" },
  { name: "description", label: "Description", type: "textarea" },
  { name: "location", label: "Location", type: "text" },
];

export const TYPE_EXTRA_FIELDS = {
  [ITEM_TYPES.BOOK]: [
    { name: "edition", label: "Edition", type: "text" },
    { name: "pageCount", label: "Page Count", type: "number" },
    { name: "language", label: "Language", type: "text" },
    { name: "genre", label: "Genre", type: "text" },
  ],
  [ITEM_TYPES.JOURNAL]: [
    { name: "issn", label: "ISSN", type: "text" },
    { name: "volume", label: "Volume", type: "text" },
    { name: "issue", label: "Issue", type: "text" },
    {
      name: "publicationFrequency",
      label: "Publication Frequency",
      type: "text",
    },
  ],
  [ITEM_TYPES.COMIC]: [
    { name: "series", label: "Series", type: "text" },
    { name: "volumeNumber", label: "Volume Number", type: "number" },
    { name: "illustrator", label: "Illustrator", type: "text" },
    { name: "colorType", label: "Color Type", type: "text" },
    { name: "targetAge", label: "Target Age", type: "text" },
  ],
};

export const getFieldsForType = (type) => [
  ...BASE_FIELDS,
  ...(TYPE_EXTRA_FIELDS[type] || []),
];
