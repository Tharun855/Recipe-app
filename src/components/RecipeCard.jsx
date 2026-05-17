import React from 'react';
import "./styles/RecipeCard.css"; 

const RecipeCard = ({ recipe, selected }) => {
  const handleClick = () => {
    if (selected) {
      selected(recipe); // ✅ only call if provided
    }
  };

  return (
    <div className="recipe-card" onClick={handleClick}>
      <img 
        src={recipe?.strMealThumb || '/placeholder.jpg'} 
        alt={recipe?.strMeal || 'Recipe image'} 
      />
      <h3>{recipe?.strMeal}</h3>
      <p>{recipe?.strCategory || 'Unknown category'}</p>
    </div>
  );
};

export default RecipeCard;
