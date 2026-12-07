import { configureStore } from "@reduxjs/toolkit";

import modalReducer from "./slices/modalSlice";
import uiReducer from "./slices/uiSlice.js";
import searchReducer from "./slices/searchSlice.js";

const store = configureStore({
  reducer: {
    modal: modalReducer,
    ui: uiReducer,
    search: searchReducer,
  },
});

export default store;
