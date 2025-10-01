import { useState } from "react";
import { useDispatch } from "react-redux";
import { updateRecipe, deleteRecipe } from "../redux/thunks";

const RecipeDetails = ({ recipe }) => {
  const dispatch = useDispatch();
  const [editMode, setEditMode] = useState(false);
  const [title, setTitle] = useState(recipe.title);
  const [ingredients, setIngredients] = useState(recipe.ingredients);

  const handleUpdate = () => {
    dispatch(updateRecipe({ ...recipe, title, ingredients }));
    setEditMode(false);
  };

  const handleDelete = () => {
    dispatch(deleteRecipe(recipe.id));
  };

  return (
    <div className="card mb-2 p-2">
      {editMode ? (
        <>
          <input className="form-control mb-2" value={title} onChange={e => setTitle(e.target.value)} />
          <textarea className="form-control mb-2" value={ingredients} onChange={e => setIngredients(e.target.value)} />
          <button className="btn btn-success btn-sm" onClick={handleUpdate}>Save</button>
        </>
      ) : (
        <>
          <h5>{recipe.title}</h5>
          <p>{recipe.ingredients}</p>
          <button className="btn btn-warning btn-sm" onClick={() => setEditMode(true)}>Edit</button>
          <button className="btn btn-danger btn-sm ms-2" onClick={handleDelete}>Delete</button>
        </>
      )}
    </div>
  );
};

export default RecipeDetails;
