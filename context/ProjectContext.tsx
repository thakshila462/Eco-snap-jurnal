import React, { createContext, useEffect, useState, ReactNode } from "react";
import { onAuthStateChanged } from "firebase/auth";
import { auth } from "@/service/firebase";
import { getProjects, updateProjectProgress } from "@/service/projectService";

interface ProjectContextType {
  projects: any[];
  loading: boolean;
  refresh: () => Promise<void>;
  completeProject: (id: string, progress: number) => Promise<void>;
}

export const ProjectContext = createContext<ProjectContextType>({} as ProjectContextType);

export const ProjectProvider = ({ children }: { children: ReactNode }) => {
  const [projects, setProjects] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);

  const loadProjects = async () => {
    try {
      setLoading(true);
      const data = await getProjects();
      console.log("PROJECT DATA:", data);
      setProjects(data);
    } catch (error) {
      console.log("PROJECT LOAD ERROR", error);
    } finally {
      setLoading(false);
    }
  };

  const completeProject = async (id: string, progress: number) => {
    try {
      await updateProjectProgress(id, progress);
      await loadProjects();
    } catch (error) {
      console.log("UPDATE PROJECT ERROR", error);
    }
  };

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      if (user) {
        loadProjects();
      } else {
        setProjects([]);
      }
    });

    return unsubscribe;
  }, []);

  return (
    <ProjectContext.Provider
      value={{
        projects,
        loading,
        refresh: loadProjects,
        completeProject,
      }}
    >
      {children}
    </ProjectContext.Provider>
  );
};