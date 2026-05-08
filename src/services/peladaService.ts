import {
  addDoc,
  collection,
  doc,
  getDocs,
  orderBy,
  query,
  serverTimestamp,
  setDoc,
  updateDoc,
  where
} from "firebase/firestore";

import { db } from "../firebase/config";
import { firestoreCollections } from "../firebase/firestoreSchema";
import { Invitation, Pelada, Rating } from "../types";

export async function createPelada(payload: Omit<Pelada, "id" | "status" | "distanceKm" | "averageConfirmedRating">) {
  const ref = await addDoc(collection(db, firestoreCollections.peladas), {
    ...payload,
    status: "open",
    createdAt: serverTimestamp()
  });
  return ref.id;
}

export async function fetchOpenPeladas() {
  const snapshot = await getDocs(
    query(collection(db, firestoreCollections.peladas), where("status", "==", "open"), orderBy("dateTime", "asc"))
  );
  return snapshot.docs.map((item: { id: string; data: () => Record<string, unknown> }) => ({ id: item.id, ...item.data() })) as Pelada[];
}

export async function confirmPresence(peladaId: string, userId: string, positionChosen: string) {
  await setDoc(doc(db, firestoreCollections.participants, `${peladaId}_${userId}`), {
    peladaId,
    userId,
    confirmed: true,
    positionChosen,
    confirmedAt: serverTimestamp()
  });
}

export async function sendInvitation(invitation: Omit<Invitation, "id" | "status">) {
  return addDoc(collection(db, firestoreCollections.invitations), {
    ...invitation,
    status: "pending",
    createdAt: serverTimestamp()
  });
}

export async function updateInvitationStatus(invitationId: string, status: Invitation["status"]) {
  return updateDoc(doc(db, firestoreCollections.invitations, invitationId), { status });
}

export async function ratePlayer(rating: Omit<Rating, "id" | "timestamp">) {
  return addDoc(collection(db, firestoreCollections.ratings), {
    ...rating,
    timestamp: serverTimestamp()
  });
}
