"use server";

import {
  MAX_PHOTO_SIZE_BYTES,
  PREFERRED_TIME_OPTIONS,
  REPAIR_CATEGORY_OPTIONS,
  type PreferredTime,
  type RepairCategory,
} from "@/lib/contact";

export type ContactFormState = {
  status: "idle" | "validated" | "error";
  message: string;
  fieldErrors?: {
    name?: string;
    phone?: string;
    email?: string;
    address?: string;
    category?: string;
    preferredTime?: string;
    photo?: string;
    issue?: string;
  };
  values?: {
    name: string;
    phone: string;
    email: string;
    address: string;
    category: RepairCategory;
    preferredTime: PreferredTime;
    issue: string;
  };
};

const VALID_PREFERRED_TIMES = new Set<string>(
  PREFERRED_TIME_OPTIONS.map((option) => option.value),
);

const VALID_CATEGORIES = new Set<string>(
  REPAIR_CATEGORY_OPTIONS.map((option) => option.value),
);

/**
 * Sprawdza sygnaturę pliku (magic bytes), aby nie polegać wyłącznie na nazwie lub deklarowanym typie MIME.
 */
async function isSupportedImageFile(file: File): Promise<boolean> {
  const bytes = new Uint8Array(await file.slice(0, 12).arrayBuffer());
  if (bytes.length < 4) return false;

  const isJpeg = bytes[0] === 0xff && bytes[1] === 0xd8 && bytes[2] === 0xff;
  if (isJpeg) return true;

  const isPng =
    bytes.length >= 8 &&
    bytes[0] === 0x89 &&
    bytes[1] === 0x50 &&
    bytes[2] === 0x4e &&
    bytes[3] === 0x47 &&
    bytes[4] === 0x0d &&
    bytes[5] === 0x0a &&
    bytes[6] === 0x1a &&
    bytes[7] === 0x0a;
  if (isPng) return true;

  const isWebp =
    bytes.length >= 12 &&
    bytes[0] === 0x52 &&
    bytes[1] === 0x49 &&
    bytes[2] === 0x46 &&
    bytes[3] === 0x46 &&
    bytes[8] === 0x57 &&
    bytes[9] === 0x45 &&
    bytes[10] === 0x42 &&
    bytes[11] === 0x50;
  return isWebp;
}

/**
 * Waliduje dane formularza kontaktowego po stronie serwera przed zapisem do Firestore.
 */
export async function validateContactForm(
  formData: FormData,
): Promise<ContactFormState> {
  const name = String(formData.get("name") ?? "").trim();
  const phone = String(formData.get("phone") ?? "").trim();
  const email = String(formData.get("email") ?? "").trim();
  const address = String(formData.get("address") ?? "").trim();
  const rawCategory = String(formData.get("category") ?? "naprawy").trim();
  const rawPreferredTime = String(formData.get("preferredTime") ?? "dowolna").trim();
  const issue = String(formData.get("issue") ?? "").trim();
  const photoEntry = formData.get("photo");

  const fieldErrors: ContactFormState["fieldErrors"] = {};

  if (name.length < 2) {
    fieldErrors.name = "Podaj imię (co najmniej 2 znaki).";
  } else if (name.length > 80) {
    fieldErrors.name = "Imię może mieć maksymalnie 80 znaków.";
  }

  const digitsCount = phone.replace(/\D/g, "").length;
  if (digitsCount < 9 || digitsCount > 15 || !/^[+\d\s()-]+$/.test(phone)) {
    fieldErrors.phone = "Podaj poprawny numer telefonu (np. 000 000 000).";
  }

  if (email.length > 0) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (email.length > 120 || !emailRegex.test(email)) {
      fieldErrors.email = "Podaj poprawny adres e-mail.";
    }
  }

  if (address.length > 0) {
    if (address.length < 3) {
      fieldErrors.address = "Adres powinien mieć co najmniej 3 znaki.";
    } else if (address.length > 200) {
      fieldErrors.address = "Adres może mieć maksymalnie 200 znaków.";
    }
  }

  const category: RepairCategory = VALID_CATEGORIES.has(rawCategory)
    ? (rawCategory as RepairCategory)
    : "naprawy";

  if (!VALID_CATEGORIES.has(rawCategory)) {
    fieldErrors.category = "Wybierz kategorię z listy.";
  }

  const preferredTime: PreferredTime = VALID_PREFERRED_TIMES.has(rawPreferredTime)
    ? (rawPreferredTime as PreferredTime)
    : "dowolna";

  if (!VALID_PREFERRED_TIMES.has(rawPreferredTime)) {
    fieldErrors.preferredTime = "Wybierz jedną z dostępnych pór wykonania usługi.";
  }

  if (photoEntry instanceof File && photoEntry.size > 0) {
    if (photoEntry.size > MAX_PHOTO_SIZE_BYTES) {
      fieldErrors.photo = "Zdjęcie może mieć maksymalnie 5 MB.";
    } else if (!(await isSupportedImageFile(photoEntry))) {
      fieldErrors.photo =
        "Dozwolone są wyłącznie zdjęcia w formacie JPG, PNG lub WebP.";
    }
  }

  if (issue.length < 10) {
    fieldErrors.issue = "Opisz krótko usterkę (co najmniej 10 znaków).";
  } else if (issue.length > 1500) {
    fieldErrors.issue = "Opis usterki może mieć maksymalnie 1500 znaków.";
  }

  if (Object.keys(fieldErrors).length > 0) {
    return {
      status: "error",
      message: "Popraw zaznaczone pola i spróbuj ponownie.",
      fieldErrors,
      values: { name, phone, email, address, category, preferredTime, issue },
    };
  }

  return {
    status: "validated",
    message: "",
    values: { name, phone, email, address, category, preferredTime, issue },
  };
}
