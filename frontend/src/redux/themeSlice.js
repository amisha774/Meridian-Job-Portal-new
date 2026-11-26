import { createSlice } from "@reduxjs/toolkit";
const THEME_KEY = "meridian_theme_mode";
function getInitialTheme() {
  if (typeof window === "undefined") return "light";
  const saved = localStorage.getItem(THEME_KEY);
  if (saved === "dark" || saved === "light") return saved;
  return "light";
}
function applyThemeClass(mode) {
  if (typeof document === "undefined") return;
  const root = document.documentElement;
  if (mode === "dark") {
    root.classList.add("dark");
  } else {
    root.classList.remove("dark");
  }
}
const initialMode = getInitialTheme();
applyThemeClass(initialMode);
const themeSlice = createSlice({
  name: "theme",
  initialState: {
    mode: initialMode
  },
  reducers: {
    toggleTheme(state) {
      state.mode = state.mode === "light" ? "dark" : "light";
      localStorage.setItem(THEME_KEY, state.mode);
      applyThemeClass(state.mode);
    },
    setTheme(state, action) {
      state.mode = action.payload;
      localStorage.setItem(THEME_KEY, state.mode);
      applyThemeClass(state.mode);
    }
  }
});
const { toggleTheme, setTheme } = themeSlice.actions;
var stdin_default = themeSlice.reducer;
export {
  stdin_default as default,
  setTheme,
  toggleTheme
};
