import { createSlice } from "@reduxjs/toolkit";
import type { PayloadAction } from "@reduxjs/toolkit";
import type { RootState } from "..";
import type { Project } from "@/types/project";

type ProjectsState = {
  items: Project[];
};

export const initialProjects: Project[] = [
  {
    _id: "69c743f70915d4077e617432",
    title: "X Pic",
    subTitle: "Editor Section",
    image: {
      light: { url: "https://res.cloudinary.com/dvzsnzhka/image/upload/v1774666285/mbxa4yskigzallgoy6ha.png", publicId: "mbxa4yskigzallgoy6ha" },
      dark: { url: "https://res.cloudinary.com/dvzsnzhka/image/upload/v1774666717/nlmmebe84pcr2t43pfuk.png", publicId: "nlmmebe84pcr2t43pfuk" },
    },
    stack: ["Vite", "React", "TypeScript", "Tailwind", "Framer Motion", "Shadcn"],
    description: [
      "Real Tweet Fetching: Simply paste an X/Twitter URL to automatically fetch post content, user info, and images.",
      "Interactive Editor: Click and edit text directly on the card.",
      "Media Support: Upload custom avatars and post images.",
      "High-Quality Export: Download creations as PNG or JPG files.",
      'Quick Share: Copy the visual to the clipboard for use in other apps.',
    ],
    links: { site: "https://x-screenshot.vercel.app/", github: "https://github.com/rameshdotdev/xpic" },
    status: "live",
    isPinned: false,
    createdAt: "2026-03-28T02:59:03.806Z",
    updatedAt: "2026-03-28T02:59:03.806Z",
  },
  {
    _id: "69a2c8b72c213288040e542d",
    title: "Aryan IT Solutions",
    subTitle: "A Service Provider",
    image: {
      light: { url: "https://res.cloudinary.com/dvzsnzhka/image/upload/v1772275882/rjkztnullblsjpoh3gqe.png", publicId: "rjkztnullblsjpoh3gqe" },
      dark: { url: "https://res.cloudinary.com/dvzsnzhka/image/upload/v1772275891/fbmukxc6dqqs9obzb84k.png", publicId: "fbmukxc6dqqs9obzb84k" },
    },
    stack: ["Next.js", "Shadcn", "Node.js", "Express.js"],
    description: ["A service platform for finding engineers who install CCTV, alarm and security systems."],
    links: { site: "https://cctv.imramesh.in", github: "https://github.com/rameshdotdev/cctv" },
    status: "live",
    isPinned: false,
    createdAt: "2026-02-28T10:51:35.839Z",
    updatedAt: "2026-03-26T03:35:10.302Z",
  },
  {
    _id: "6979f0df8479bd2138091e1f",
    title: "Aryan Estate",
    subTitle: "A real estate platform",
    image: {
      light: { url: "https://res.cloudinary.com/dvzsnzhka/image/upload/v1769599172/xogf5gcjyrrg44nhjeuc.png", publicId: "xogf5gcjyrrg44nhjeuc" },
      dark: { url: "https://res.cloudinary.com/dvzsnzhka/image/upload/v1769599172/xogf5gcjyrrg44nhjeuc.png", publicId: "xogf5gcjyrrg44nhjeuc" },
    },
    stack: ["React.js", "Redux Toolkit", "Tailwind CSS", "Node.js", "Express.js", "MongoDB", "JWT", "Google Auth", "Firebase"],
    description: [
      "A full-stack MERN real estate platform with secure JWT and Google OAuth authentication.",
      "Includes protected routes, user profile management, property CRUD and MongoDB filtering, sorting and search.",
      "Integrates multi-image uploads and Redux Toolkit state management.",
    ],
    links: { site: "https://aryan-estate.onrender.com/", github: "https://github.com/rameshdotdev/aryan_estate" },
    status: "live",
    isPinned: false,
    createdAt: "2026-01-28T11:19:59.320Z",
    updatedAt: "2026-01-28T11:19:59.320Z",
  },
  {
    _id: "6974ca6f5ec6f8e948c2186c",
    title: "IMDB Clone",
    subTitle: "Home Feed",
    isPinned: false,
    image: {
      dark: { url: "https://res.cloudinary.com/dvzsnzhka/image/upload/v1769261647/qzwlxhs89mguzdwjkqe5.png", publicId: "qzwlxhs89mguzdwjkqe5" },
      light: { url: "https://res.cloudinary.com/dvzsnzhka/image/upload/v1769261647/qzwlxhs89mguzdwjkqe5.png", publicId: "qzwlxhs89mguzdwjkqe5" },
    },
    stack: ["Next.js", "TypeScript", "Tailwind CSS"],
    description: ["A movie database interface with movie details, reviews, news and trailers."],
    links: { site: "https://imdb-next-clone-two.vercel.app/", github: "https://github.com/rameshdotdev/imdb-next-clone" },
    status: "live",
    createdAt: "2026-01-24T13:34:39.636Z",
    updatedAt: "2026-01-24T13:34:39.636Z",
  },
  {
    _id: "6974c9fe5ec6f8e948c2185e",
    title: "Twitter Valentine",
    subTitle: "Home Feed",
    isPinned: true,
    image: {
      dark: { url: "https://res.cloudinary.com/dvzsnzhka/image/upload/v1769261523/q3wnrue5dgwudaxxfsex.png", publicId: "q3wnrue5dgwudaxxfsex" },
      light: { url: "https://res.cloudinary.com/dvzsnzhka/image/upload/v1769261523/q3wnrue5dgwudaxxfsex.png", publicId: "q3wnrue5dgwudaxxfsex" },
    },
    stack: ["React", "TypeScript", "Tailwind"],
    description: ["A playful social media themed app for discovering and sharing a humorous perfect match."],
    links: { site: "https://valentine-x.vercel.app/", github: "https://github.com/rameshdotdev/valentine-x" },
    status: "live",
    createdAt: "2026-01-24T13:32:46.044Z",
    updatedAt: "2026-01-24T14:33:20.005Z",
  },
  {
    _id: "6974c56704fcfca69d48de27",
    title: "Lunel",
    subTitle: "Coming Soon",
    isPinned: false,
    image: {
      dark: { url: "https://res.cloudinary.com/dvzsnzhka/image/upload/v1769260386/jb2wwlzlmcdbswgvohgi.webp", publicId: "jb2wwlzlmcdbswgvohgi" },
      light: { url: "https://res.cloudinary.com/dvzsnzhka/image/upload/v1769260386/jb2wwlzlmcdbswgvohgi.webp", publicId: "jb2wwlzlmcdbswgvohgi" },
    },
    stack: ["Lorem", "Ipsum", "Dolar", "Sit", "Amet"],
    description: ["A project currently in the building phase."],
    status: "building",
    createdAt: "2026-01-24T13:13:11.388Z",
    updatedAt: "2026-01-24T13:13:11.388Z",
    links: { site: "http://localhost", github: "http://localhost" },
  },
  {
    _id: "6974be3004fcfca69d48ddcf",
    title: "Asap",
    subTitle: "Coming Soon",
    isPinned: false,
    image: {
      dark: { url: "https://res.cloudinary.com/dvzsnzhka/image/upload/v1769260386/jb2wwlzlmcdbswgvohgi.webp", publicId: "gayrs853nwgvig26kd5v" },
      light: { url: "https://res.cloudinary.com/dvzsnzhka/image/upload/v1769260386/jb2wwlzlmcdbswgvohgi.webp", publicId: "gayrs853nwgvig26kd5v" },
    },
    stack: ["Next.js", "Bun", "TypeScript", "Express", "Prisma", "Socket.IO", "WebRTC", "Tailwind", "TanStack Query", "Motion"],
    description: ["A platform for recording studio-quality video calls locally for creators and remote interviews."],
    links: { github: "https://github.com/rameshdotdev/asap" },
    status: "building",
    createdAt: "2026-01-24T12:42:24.212Z",
    updatedAt: "2026-01-24T12:42:24.212Z",
  },
];

const initialState: ProjectsState = { items: initialProjects };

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
