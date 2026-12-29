import { createSlice } from "@reduxjs/toolkit";
import type { PayloadAction } from "@reduxjs/toolkit";
import type { RootState } from "..";
import { Hero } from "@/types/profile";

import { hero } from "@/data/portfolio/hero";

type HeroState = Hero & {
  activeIndex: 0 | 1;
};

const initialState: HeroState = {
  ...hero,
  activeIndex: 0,
};

export const heroSlice = createSlice({
  name: "hero",
  initialState,
  reducers: {
    setHeroData: (state, action: PayloadAction<Hero>) => {
      state._id = action.payload._id || "";
      state.characters = action.payload.characters;

      // safety: if only 1 character exists
      if (!state.characters?.[1]) state.activeIndex = 0;
    },

    setActiveCharacter: (state, action: PayloadAction<0 | 1>) => {
      state.activeIndex = action.payload;
    },

    switchCharacter: (state) => {
      state.activeIndex = state.activeIndex === 0 ? 1 : 0;
    },

    resetHeroData: () => initialState,
  },
});

export const {
  setHeroData,
  resetHeroData,
  switchCharacter,
  setActiveCharacter,
} = heroSlice.actions;

export const getHeroData = (state: RootState) => state.hero;

// optional selectors (recommended)
export const getActiveIndex = (state: RootState) => state.hero.activeIndex;
export const getActiveCharacter = (state: RootState) =>
  state.hero.characters?.[state.hero.activeIndex];

export default heroSlice.reducer;
