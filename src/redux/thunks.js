import axios from "axios";
import { setLoading, setRecipes, addRecipeAction, updateRecipeAction, deleteRecipeAction } from "./actions";

const API_URL = "http://localhost:5000/recipes";

export const fetchRecipes = () => async (dispatch) => {
  dispatch(setLoading(true));
  const res = await axios.get(API_URL);
  dispatch(setRecipes(res.data));
};

export const addRecipe = (recipe) => async (dispatch) => {
  const res = await axios.post(API_URL, recipe);
  dispatch(addRecipeAction(res.data));
};

export const updateRecipe = (recipe) => async (dispatch) => {
  const res = await axios.put(`${API_URL}/${recipe.id}`, recipe);
  dispatch(updateRecipeAction(res.data));
};

export const deleteRecipe = (id) => async (dispatch) => {
  await axios.delete(`${API_URL}/${id}`);
  dispatch(deleteRecipeAction(id));
};
