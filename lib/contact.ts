export const PREFERRED_TIME_OPTIONS = [
  { value: "dowolna", label: "Dowolna pora (8:00–18:00)" },
  { value: "rano", label: "Rano (8:00–12:00)" },
  { value: "popoludnie", label: "Popołudnie (12:00–16:00)" },
  { value: "wieczor", label: "Późne popołudnie (16:00–18:00)" },
] as const;

export type PreferredTime = (typeof PREFERRED_TIME_OPTIONS)[number]["value"];

export const MAX_PHOTO_SIZE_BYTES = 5 * 1024 * 1024;
