import { configureStore } from "@reduxjs/toolkit";

import counter from "./reducers/counterSlice";
import userRedus from "./reducers/userSlice";
import reysRedus from "./reducers/reysSlice";
import { api } from "./services/api";

export const store = configureStore({
  reducer: {
    counter: counter,
    user: userRedus,
    reys: reysRedus,
    [api.reducerPath]: api.reducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(api.middleware),
});
