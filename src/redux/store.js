import { createStore, applyMiddleware } from "redux";
import { default as thunk } from "redux-thunk"; // ✅ Vite-compatible
import { recipeReducer } from "./reducers";

const store = createStore(recipeReducer, applyMiddleware(thunk));

export default store;
