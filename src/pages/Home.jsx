import React, { useState, useEffect } from 'react';
import { fetchRecipes } from '../utils/api';
import RecipeCard from '../components/RecipeCard';
import "./Home.css";
import Loader from '../components/Loader';
import RecipeModal from '../components/RecipeModal';
import SearchBar from '../components/SearchBar';

const Home = () => {
  const [chickenRecipes, setChickenRecipes] = useState([]);
  const [soupRecipes, setSoupRecipes] = useState([]);
  const [exploreAll, setExploreAll] = useState([]);
  const [visibleCount, setVisibleCount] = useState(15);
  const [loading, setLoading] = useState(true);
  const [selectedRecipe, setSelectedRecipe] = useState(null);

  const [searchQuery, setSearchQuery] = useState("");
  const [searchResults, setSearchResults] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        const [chicken, soup, all] = await Promise.all([
          fetchRecipes("chicken"),
          fetchRecipes("soup"),
          fetchRecipes("a"),
        ]);
        setChickenRecipes((chicken || []).slice(0, 6));
        setSoupRecipes((soup || []).slice(0, 6));
        setExploreAll((all || []).slice(0, 30));

        console.log("Fetched chicken recipes:", chicken);
        console.log("Fetched soup recipes:", soup);
        console.log("Fetched all recipes:", all);
      } catch (err) {
        console.error("Error fetching recipes:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  const handleSearch = async (query) => {
    setSearchQuery(query);
    if (!query.trim()) return;
    try {
      setLoading(true);
      const results = await fetchRecipes(query);
      setSearchResults(results || []);
      console.log("Search results for:", query, results);
    } catch (err) {
      console.error("Error searching recipes:", err);
    } finally {
      setLoading(false);
    }
  };

  const ClearSearch = () => {
    setSearchQuery("");
    setSearchResults([]);
    console.log("Search cleared");
  };

  const showMore = () => {
    setVisibleCount((prev) => prev + 5);
    console.log("Show more clicked, new visibleCount:", visibleCount + 5);
  };

  if (loading) return <Loader />;

  return (
    <div className="home-container">
      <SearchBar onSearch={handleSearch} onClear={ClearSearch} />

      {/* Search Results Section */}
      {searchQuery && (
        <div className="section">
          <h2>Search Results for "{searchQuery}"</h2>
          <div className="recipe-grid">
            {searchResults.length > 0 ? (
              searchResults.map((r) => (
                <RecipeCard key={r.idMeal} recipe={r} selected={setSelectedRecipe} />
              ))
            ) : (
              <p>No recipes found.</p>
            )}
          </div>
        </div>
      )}

      {/* Chicken Section */}
      <div className="section">
        <h2>Chicken Recipes</h2>
        <div className="recipe-grid">
          {chickenRecipes.length > 0 ? (
            chickenRecipes.map((r) => (
              <RecipeCard key={r.idMeal} recipe={r} selected={setSelectedRecipe} />
            ))
          ) : (
            <p>No chicken recipes found.</p>
          )}
        </div>
      </div>

      {/* Soup Section */}
      <div className="section">
        <h2>Soup Recipes</h2>
        <div className="recipe-grid">
          {soupRecipes.length > 0 ? (
            soupRecipes.map((r) => (
              <RecipeCard key={r.idMeal} recipe={r} selected={setSelectedRecipe} />
            ))
          ) : (
            <p>No soup recipes found.</p>
          )}
        </div>
      </div>

      {/* Explore All Section */}
      <div className="section">
        <h2>Explore All</h2>
        <div className="recipe-grid">
          {exploreAll.length > 0 ? (
            exploreAll.slice(0, visibleCount).map((r) => (
              <RecipeCard key={r.idMeal} recipe={r} selected={setSelectedRecipe} />
            ))
          ) : (
            <p>No recipes found.</p>
          )}
        </div>

        {visibleCount < exploreAll.length && (
          <button className="load-more" onClick={showMore}>
            Show More
          </button>
        )}
      </div>

      {selectedRecipe && (
        <RecipeModal recipe={selectedRecipe} onClose={() => setSelectedRecipe(null)} />
      )}
    </div>
  );
};

export default Home;
