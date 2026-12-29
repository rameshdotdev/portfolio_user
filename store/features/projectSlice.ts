import { createSlice } from "@reduxjs/toolkit";
import type { PayloadAction } from "@reduxjs/toolkit";
import type { RootState } from "..";
import type { Project } from "@/types/project";

type ProjectsState = {
  items: Project[];
};

import { projects } from "@/data/portfolio/projects";

const initialState: ProjectsState = { items: projects };

export const projectSlice = createSlice({
  name: "projects",
  initialState,
  reducers: {
    setProjects: (state, action: PayloadAction<Project[]>) => { state.items = action.payload; },
    addProject: (state, action: PayloadAction<Project>) => { state.items.unshift(action.payload); },
    updateProjectInStore: (state, action: PayloadAction<Project>) => {
      const index = state.items.findIndex((project) => project._id === action.payload._id);
      if (index !== -1) state.items[index] = action.payload;
    },
    removeProject: (state, action: PayloadAction<string>) => {
      state.items = state.items.filter((project) => project._id !== action.payload);
    },
    clearProjects: (state) => { state.items = []; },
  },
});

export const { setProjects, addProject, updateProjectInStore, removeProject, clearProjects } = projectSlice.actions;
export const selectProjects = (state: RootState) => state.projects.items;
export const selectProjectById = (id: string) => (state: RootState) =>
  state.projects.items.find((project) => project._id === id);

export default projectSlice.reducer;
