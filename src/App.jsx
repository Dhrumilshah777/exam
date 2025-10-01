import Navbar from "./components/Navbar";
import RecipeList from "./components/RecipeList";
import RecipeForm from "./components/RecipeForm";
import Login from "./components/Login";
import PrivateRoute from "./components/PrivateRoute";
import { Routes, Route } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";

function App() {
  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={<RecipeList />} />
        <Route path="/add" element={<PrivateRoute><RecipeForm /></PrivateRoute>} />
        <Route path="/login" element={<Login />} />
      </Routes>
    </>
  );
}

export default App;
