import {
  addDoc,
  collection,
  doc,
  getDoc,
  limit,
  onSnapshot,
  orderBy,
  query,
  serverTimestamp,
  setDoc,
  Timestamp,
  updateDoc,
  where,
  type Unsubscribe,
} from "firebase/firestore";
import { getDownloadURL, ref, uploadBytes } from "firebase/storage";
import type {
  PreferredTime,
  RepairCategory,
  RepairStatus,
} from "@/lib/contact";
import { db, storage } from "./config";

export interface UserProfile {
  uid: string;
  email: string;
  displayName: string;
  phone: string;
  address: string;
  role: "client" | "admin";
  createdAt?: Date | null;
  updatedAt?: Date | null;
}

export interface RepairRequest {
  id: string;
  userId: string | null;
  name: string;
  phone: string;
  email: string;
  address: string;
  preferredTime: PreferredTime;
  category: RepairCategory;
  issue: string;
  photoUrl: string | null;
  status: RepairStatus;
  estimatedPrice: string | null;
  adminNote: string | null;
  createdAt: Date | null;
  updatedAt: Date | null;
}

export interface CreateRepairRequestInput {
  userId: string | null;
  name: string;
  phone: string;
  email: string;
  address: string;
  preferredTime: PreferredTime;
  category: RepairCategory;
  issue: string;
  photoFile?: File | null;
}

export interface ReviewItem {
  id: string;
  userId: string;
  name: string;
  place: string;
  quote: string;
  rating: number;
  createdAt: Date | null;
}

function toDate(value: unknown): Date | null {
  if (value instanceof Timestamp) {
    return value.toDate();
  }
  if (value instanceof Date) {
    return value;
  }
  return null;
}

function mapRepairRequest(
  id: string,
  data: Record<string, unknown>,
): RepairRequest {
  return {
    id,
    userId: typeof data.userId === "string" ? data.userId : null,
    name: typeof data.name === "string" ? data.name : "",
    phone: typeof data.phone === "string" ? data.phone : "",
    email: typeof data.email === "string" ? data.email : "",
    address: typeof data.address === "string" ? data.address : "",
    preferredTime:
      typeof data.preferredTime === "string"
        ? (data.preferredTime as PreferredTime)
        : "dowolna",
    category:
      typeof data.category === "string"
        ? (data.category as RepairCategory)
        : "naprawy",
    issue: typeof data.issue === "string" ? data.issue : "",
    photoUrl: typeof data.photoUrl === "string" ? data.photoUrl : null,
    status:
      typeof data.status === "string"
        ? (data.status as RepairStatus)
        : "nowe",
    estimatedPrice:
      typeof data.estimatedPrice === "string" ? data.estimatedPrice : null,
    adminNote: typeof data.adminNote === "string" ? data.adminNote : null,
    createdAt: toDate(data.createdAt),
    updatedAt: toDate(data.updatedAt),
  };
}

export async function getUserProfile(uid: string): Promise<UserProfile | null> {
  const snap = await getDoc(doc(db, "users", uid));
  if (!snap.exists()) return null;
  const data = snap.data();
  return {
    uid: snap.id,
    email: typeof data.email === "string" ? data.email : "",
    displayName: typeof data.displayName === "string" ? data.displayName : "",
    phone: typeof data.phone === "string" ? data.phone : "",
    address: typeof data.address === "string" ? data.address : "",
    role: data.role === "admin" ? "admin" : "client",
    createdAt: toDate(data.createdAt),
    updatedAt: toDate(data.updatedAt),
  };
}

export async function updateUserProfile(
  uid: string,
  updates: { displayName: string; phone: string; address: string },
): Promise<void> {
  await setDoc(
    doc(db, "users", uid),
    {
      displayName: updates.displayName.trim(),
      phone: updates.phone.trim(),
      address: updates.address.trim(),
      updatedAt: serverTimestamp(),
    },
    { merge: true },
  );
}

/**
 * Zapisuje zgłoszenie w kolekcji `repairRequests` i opcjonalnie wysyła zdjęcie do Firebase Storage.
 */
export async function createRepairRequest(
  input: CreateRepairRequestInput,
): Promise<{ id: string; photoUploaded: boolean }> {
  let photoUrl: string | null = null;
  let photoUploaded = false;

  if (input.photoFile && input.photoFile.size > 0) {
    try {
      const safeName = input.photoFile.name.replace(/[^a-zA-Z0-9._-]/g, "_");
      const folder = input.userId ?? "guests";
      const storageRef = ref(
        storage,
        `repair-photos/${folder}/${Date.now()}-${safeName}`,
      );
      await uploadBytes(storageRef, input.photoFile, {
        contentType: input.photoFile.type || "image/jpeg",
      });
      photoUrl = await getDownloadURL(storageRef);
      photoUploaded = true;
    } catch {
      // Jeśli Storage nie jest włączony w planie projektu, nie blokujemy zgłoszenia.
      photoUrl = null;
      photoUploaded = false;
    }
  }

  const docRef = await addDoc(collection(db, "repairRequests"), {
    userId: input.userId,
    name: input.name.trim(),
    phone: input.phone.trim(),
    email: input.email.trim(),
    address: input.address.trim(),
    preferredTime: input.preferredTime,
    category: input.category,
    issue: input.issue.trim(),
    photoUrl,
    status: "nowe" satisfies RepairStatus,
    estimatedPrice: null,
    adminNote: null,
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  });

  return { id: docRef.id, photoUploaded };
}

export function subscribeToUserRepairRequests(
  userId: string,
  onData: (items: RepairRequest[]) => void,
  onError?: (error: Error) => void,
): Unsubscribe {
  const q = query(
    collection(db, "repairRequests"),
    where("userId", "==", userId),
    orderBy("createdAt", "desc"),
    limit(50),
  );

  return onSnapshot(
    q,
    (snapshot) => {
      onData(
        snapshot.docs.map((d) =>
          mapRepairRequest(d.id, d.data() as Record<string, unknown>),
        ),
      );
    },
    (err) => {
      onError?.(err);
    },
  );
}

export function subscribeToAllRepairRequests(
  onData: (items: RepairRequest[]) => void,
  onError?: (error: Error) => void,
): Unsubscribe {
  const q = query(
    collection(db, "repairRequests"),
    orderBy("createdAt", "desc"),
    limit(100),
  );

  return onSnapshot(
    q,
    (snapshot) => {
      onData(
        snapshot.docs.map((d) =>
          mapRepairRequest(d.id, d.data() as Record<string, unknown>),
        ),
      );
    },
    (err) => {
      onError?.(err);
    },
  );
}

export async function cancelRepairRequest(requestId: string): Promise<void> {
  await updateDoc(doc(db, "repairRequests", requestId), {
    status: "anulowane" satisfies RepairStatus,
    updatedAt: serverTimestamp(),
  });
}

export async function updateRepairRequestByAdmin(
  requestId: string,
  updates: {
    status: RepairStatus;
    estimatedPrice?: string | null;
    adminNote?: string | null;
  },
): Promise<void> {
  await updateDoc(doc(db, "repairRequests", requestId), {
    status: updates.status,
    estimatedPrice: updates.estimatedPrice?.trim() || null,
    adminNote: updates.adminNote?.trim() || null,
    updatedAt: serverTimestamp(),
  });
}

export async function createReview(input: {
  userId: string;
  name: string;
  place: string;
  quote: string;
  rating: number;
}): Promise<string> {
  const docRef = await addDoc(collection(db, "reviews"), {
    userId: input.userId,
    name: input.name.trim(),
    place: input.place.trim() || "Kołobrzeg",
    quote: input.quote.trim(),
    rating: Math.min(5, Math.max(1, Math.round(input.rating))),
    createdAt: serverTimestamp(),
  });
  return docRef.id;
}

export function subscribeToReviews(
  onData: (items: ReviewItem[]) => void,
): Unsubscribe {
  const q = query(
    collection(db, "reviews"),
    orderBy("createdAt", "desc"),
    limit(9),
  );

  return onSnapshot(
    q,
    (snapshot) => {
      onData(
        snapshot.docs.map((d) => {
          const data = d.data();
          return {
            id: d.id,
            userId: typeof data.userId === "string" ? data.userId : "",
            name: typeof data.name === "string" ? data.name : "Klient",
            place: typeof data.place === "string" ? data.place : "Kołobrzeg",
            quote: typeof data.quote === "string" ? data.quote : "",
            rating: typeof data.rating === "number" ? data.rating : 5,
            createdAt: toDate(data.createdAt),
          };
        }),
      );
    },
    () => {
      // Jeśli odczyt opinii nie jest możliwy, pokazujemy opinie bazowe bez błędu w UI.
      onData([]);
    },
  );
}
