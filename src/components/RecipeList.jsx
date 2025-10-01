import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchRecipes } from "../redux/thunks";
import RecipeDetails from "./RecipeDetails";

const RecipeList = () => {
  const dispatch = useDispatch();
  const { recipes, loading } = useSelector(state => state);

  useEffect(() => {
    dispatch(fetchRecipes());
  }, [dispatch]);

  if (loading) return <p className="container mt-3">Loading...</p>;

  return (
    <div className="container mt-3">
      <h2>Recipe List</h2>
      {recipes.length === 0 ? (
        <p>No recipes found</p>
      ) : (
        recipes.map(r => <RecipeDetails key={r.id} recipe={r} />)
      )}
    </div>
  );
};

export default RecipeList;
    