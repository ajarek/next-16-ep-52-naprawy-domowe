export const PREFERRED_TIME_OPTIONS = [
  { value: "dowolna", label: "Dowolna pora (8:00–18:00)" },
  { value: "rano", label: "Rano (8:00–12:00)" },
  { value: "popoludnie", label: "Popołudnie (12:00–16:00)" },
  { value: "wieczor", label: "Późne popołudnie (16:00–18:00)" },
] as const;

export type PreferredTime = (typeof PREFERRED_TIME_OPTIONS)[number]["value"];

export const REPAIR_CATEGORY_OPTIONS = [
  { value: "hydraulika", label: "Hydraulika (kran, syfon, spłuczka)" },
  { value: "elektryka", label: "Elektryka (gniazdko, lampa, włącznik)" },
  { value: "montaz", label: "Montaż (półki, karnisze, meble)" },
  { value: "naprawy", label: "Drobne naprawy domowe (drzwi, zawiasy)" },
  { value: "inne", label: "Inna usterka" },
] as const;

export type RepairCategory = (typeof REPAIR_CATEGORY_OPTIONS)[number]["value"];

export const REPAIR_STATUS_META = {
  nowe: {
    label: "Nowe zgłoszenie",
    description: "Odebraliśmy zgłoszenie i wkrótce się odezwiemy.",
    tone: "new",
  },
  w_wycenie: {
    label: "W wycenie",
    description: "Ustalamy szczegóły oraz orientacyjny koszt naprawy.",
    tone: "quote",
  },
  umowione: {
    label: "Termin umówiony",
    description: "Wizyta fachowca jest potwierdzona w kalendarzu.",
    tone: "scheduled",
  },
  w_trakcie: {
    label: "W trakcie prac",
    description: "Fachowiec realizuje naprawę.",
    tone: "progress",
  },
  zakonczone: {
    label: "Naprawione",
    description: "Prace zostały zakończone. Dziękujemy za zaufanie!",
    tone: "done",
  },
  anulowane: {
    label: "Anulowane",
    description: "Zgłoszenie zostało anulowane.",
    tone: "cancelled",
  },
} as const;

export type RepairStatus = keyof typeof REPAIR_STATUS_META;

export const MAX_PHOTO_SIZE_BYTES = 5 * 1024 * 1024;
