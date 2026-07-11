import {
  collection,
  getDocs,
  deleteDoc,
  updateDoc,
  doc,
  query,
  where,
} from "firebase/firestore";
import { auth, db } from "./firebase";

const journalCollection = collection(db, "journals");

// ============================
// GET USER JOURNALS
// ============================
export const getAllJournals = async () => {
  const user = auth.currentUser;

  if (!user) {
    console.log("User not found");
    return [];
  }

  const q = query(journalCollection, where("userId", "==", user.uid));
  const snapshot = await getDocs(q);

  let journals: any[] = snapshot.docs.map((doc) => ({
    id: doc.id,
    ...doc.data(),
  }));

  // newest first sort
  journals.sort((a: any, b: any) => {
    const dateA = a.createdAt?.toDate ? a.createdAt.toDate() : new Date(0);
    const dateB = b.createdAt?.toDate ? b.createdAt.toDate() : new Date(0);
    return dateB.getTime() - dateA.getTime();
  });

  console.log("HOME JOURNALS", journals);
  return journals;
};

// ============================
// DELETE JOURNAL
// ============================
export const deleteJournal = async (id: string) => {
  try {
    const journalRef = doc(db, "journals", id);
    await deleteDoc(journalRef);
    console.log("Journal deleted");
  } catch (error) {
    console.log("DELETE ERROR", error);
    throw error;
  }
};

// ============================
// UPDATE JOURNAL
// ============================
export const updateJournal = async (id: string, data: any) => {
  try {
    const journalRef = doc(db, "journals", id);
    await updateDoc(journalRef, {
      ...data,
      updatedAt: new Date(),
    });
    console.log("Journal updated");
  } catch (error) {
    console.log("UPDATE ERROR", error);
    throw error;
  }
};

// ============================
// HOME DATA
// ============================
export const getHomeData = async () => {
  const journals = await getAllJournals();

  return {
    journals,
    totalEntries: journals.length,
    happyDays: journals.filter(
      (item: any) =>
        item.mood?.includes("😊") || item.mood?.toLowerCase().includes("happy")
    ).length,
  };
};