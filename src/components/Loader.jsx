import React from 'react';
import "./styles/Loader.css";

const Loader = () => {
  return (
    <div className="loader">
      <div className="spinner"></div>   {/* only the circle spins */}
      <p>Loading Recipes</p>            {/* text stays static below */}
    </div>
  );
};

export default Loader;
