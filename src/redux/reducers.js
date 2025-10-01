import { SET_LOADING, SET_RECIPES, ADD_RECIPE, UPDATE_RECIPE, DELETE_RECIPE } from "./actions";

const initialState = { recipes: [], loading: false };

export const recipeReducer = (state = initialState, action) => {
  switch (action.type) {
    case SET_LOADING:
      return { ...state, loading: action.payload };
    case SET_RECIPES:
      return { ...state, recipes: action.payload, loading: false };
    case ADD_RECIPE:
      return { ...state, recipes: [...state.recipes, action.payload] };
    case UPDATE_RECIPE:
      return {
        ...state,
        recipes: state.recipes.map((r) => (r.id === action.payload.id ? action.payload : r)),
      };
    case DELETE_RECIPE:
      return { ...state, recipes: state.recipes.filter((r) => r.id !== action.id) };
    default:
      return state;
  }
};
