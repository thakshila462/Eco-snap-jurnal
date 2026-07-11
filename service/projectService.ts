import {
  collection,
  getDocs,
  addDoc,
  updateDoc,
  doc,
  query,
  where,
  serverTimestamp
} from "firebase/firestore";
import { auth, db } from "./firebase";

const projectCollection = collection(db, "projects");

// GET USER PROJECTS
export const getProjects = async () => {
  const user = auth.currentUser;

  if (!user) {
    return [];
  }

  const q = query(projectCollection, where("userId", "==", user.uid));
  const snapshot = await getDocs(q);

  return snapshot.docs.map(doc => ({
    id: doc.id,
    ...doc.data()
  }));
};

// ADD PROJECT
export const addProject = async (data: any) => {
  const user = auth.currentUser;

  if (!user) return;

  await addDoc(projectCollection, {
    ...data,
    userId: user.uid,
    createdAt: serverTimestamp()
  });
};

// UPDATE PROJECT PROGRESS
export const updateProjectProgress = async (id: string, progress: number) => {
  const ref = doc(db, "projects", id);
  await updateDoc(ref, {
    progress
  });
};