export const SET_LOADING = "SET_LOADING";
export const SET_RECIPES = "SET_RECIPES";
export const ADD_RECIPE = "ADD_RECIPE";
export const UPDATE_RECIPE = "UPDATE_RECIPE";
export const DELETE_RECIPE = "DELETE_RECIPE";

export const setLoading = (payload) => ({ type: SET_LOADING, payload });
export const setRecipes = (payload) => ({ type: SET_RECIPES, payload });
export const addRecipeAction = (payload) => ({ type: ADD_RECIPE, payload });
export const updateRecipeAction = (payload) => ({ type: UPDATE_RECIPE, payload });
export const deleteRecipeAction = (id) => ({ type: DELETE_RECIPE, id });
