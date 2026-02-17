import React, { useEffect, useState } from "react";
import Meal from "./Meal";
import styles from "./MealsList.module.css";

function MealsList() {
  const [meals, setMeals] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [debouncedSearchTerm, setDebouncedSearchTerm] = useState("");
  const [priceOrder, setPriceOrder] = useState("");

  useEffect(() => {
    const timeoutId = setTimeout(() => {
      setDebouncedSearchTerm(searchTerm);
    }, 500);
    return () => clearTimeout(timeoutId);
  }, [searchTerm]);

  const fetchMeals = async (searchQuery = "") => {
    setLoading(true);
    setError(null);

    try {
      let url = `${import.meta.env.VITE_API_URL}/api/meals/meals`;
      let queryParams = [];

      if (searchQuery) {
        const formattedSearch =
          searchQuery.charAt(0).toUpperCase() +
          searchQuery.slice(1).toLowerCase();
        queryParams.push(`title=${formattedSearch}`);
      }
      if (priceOrder)
        queryParams.push(`sortKey=price`, `sortDir=${priceOrder}`);

      if (queryParams.length > 0) {
        url += `?${queryParams.join("&")}`;
      }

      const response = await fetch(url);
      if (!response.ok) throw new Error(`Status: ${response.status}`);

      const data = await response.json();
      setMeals(Array.isArray(data) ? data : data.meals || []);
    } catch (error) {
      setError("Failed to load meals.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMeals(debouncedSearchTerm);
  }, [debouncedSearchTerm, priceOrder]);

  if (loading) return <p>Loading meals...</p>;
  if (error) return <p>{error}</p>;

  return (
    <div className={styles["meals-page-container"]}>
      <div className={styles["controls-container"]}>
        {/* Search Form */}
        <form
          onSubmit={(e) => e.preventDefault()}
          className={styles["search-form"]}
        >
          <div className={styles["search-input-wrapper"]}>
            <svg
              className={styles["search-icon"]}
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
              />
            </svg>
            <input
              type="text"
              placeholder="Search meals..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <button type="submit">Search</button>
        </form>

        {/* Sorting Controls */}
        <div className={styles["sorting-controls"]}>
          <label htmlFor="priceSort">Sort by price</label>
          <select
            id="priceSort"
            value={priceOrder}
            onChange={(e) => setPriceOrder(e.target.value)}
          >
            <option value="">Default</option>
            <option value="asc">Low → High</option>
            <option value="desc">High → Low</option>
          </select>
        </div>
      </div>

      <div className={styles["meal-container"]}>
        <div className={styles["meals-grid"]}>
          {meals.length > 0 ? (
            meals.map((meal) => (
              <Meal
                key={meal.id}
                meal={meal}
                variant="all-meals"
                showReviewbtn={true}
              />
            ))
          ) : (
            <p>No meals found</p>
          )}
        </div>
      </div>
    </div>
  );
}

export default MealsList;
