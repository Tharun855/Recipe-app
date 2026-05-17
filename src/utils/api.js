export const fetchRecipes = async (query = "") => {
  try {
    const res = await fetch(
      `https://www.themealdb.com/api/json/v1/1/search.php?s=${query}`
    );
    const data = await res.json();   // ✅ await the JSON parsing
    return data.meals || [];         // ✅ return array or empty
  } catch (err) {
    console.error("Error fetching data:", err);
    return [];
  }
};
