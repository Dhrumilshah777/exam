import { useState } from "react";
import { useDispatch } from "react-redux";
import { addRecipe } from "../redux/thunks";

const RecipeForm = () => {
  const [title, setTitle] = useState("");
  const [ingredients, setIngredients] = useState("");
  const dispatch = useDispatch();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title || !ingredients) return alert("Please fill all fields");
    dispatch(addRecipe({ title, ingredients }));
    setTitle("");
    setIngredients("");
  };

  return (
    <div className="container mt-3">
      <h2>Add Recipe</h2>
      <form onSubmit={handleSubmit}>
        <input className="form-control mb-2" placeholder="Recipe Title" value={title} onChange={e => setTitle(e.target.value)} />
        <textarea className="form-control mb-2" placeholder="Ingredients" value={ingredients} onChange={e => setIngredients(e.target.value)} />
        <button className="btn btn-primary">Add Recipe</button>
      </form>
    </div>
  );
};

export default RecipeForm;
