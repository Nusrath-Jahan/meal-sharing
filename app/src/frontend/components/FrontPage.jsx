import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Meal from "./Meal";
import styles from "./FrontPage.module.css";

function HomePage() {
  const [meals, setMeals] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const navigateAllMeal = useNavigate();

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await fetch(`${import.meta.env.VITE_API_URL}/all-meals`);
        if (!res.ok) {
          throw new Error(`HTTP status error: ${res.status}`);
        }
        const data = await res.json();
        setMeals(data.slice(0, 4));
      } catch (err) {
        console.error("Failed to fetch all meals from backend:", err);
        setError("Failed to load meals from the backend.");
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  if (loading) {
    return <p>Loading...</p>;
  }

  if (error) {
    return <p>{error}</p>;
  }

  return (
    <div className={styles["frontPage-container"]}>
      <header className={styles["header"]}></header>

      <main className={styles["main-content"]}>
        <h1 className={styles["title"]}>Good Food</h1>
        <h1 className={styles["title"]}>
          {" "}
          Delicious food, delivered to your doorstep
        </h1>
        <h1 className={styles["title"]}>
          Order now and enjoy a healthy and delicious meal
        </h1>
        <h1 className={styles["title"]}> </h1>
        <div className={styles["foodReview"]}>
          {/* Left side - Image */}
          <div className={styles["foodImage"]}>
            <img
              src="/../../public/images/Restaurant/istockphoto-2182896749-612x612.jpg"
              alt="Fresh Ingredients"
            />
          </div>

          {/* Right side - Text */}
          <div className={styles["foodReviewText"]}>
            <div>
              <h2>Fresh ingredients, Fantastic Taste</h2>
              <p className="text-700 pl-4 pr-4">
                At Good Food, freshness and quality are paramount. Our foods are
                prepared from carefully selected ingredients, so you always get
                the best possible taste experience. We take pride in using the
                highest quality ingredients – from juicy steaks to crispy
                vegetables. Every bite is created with passion and care, so you
                can enjoy food that tastes homemade and authentic. Taste the
                difference when only the best ingredients find their way to your
                plate!
              </p>
            </div>
          </div>
        </div>

        <div className={styles["mealsPreview"]}>
          <div className={styles["mealsGrid"]}>
            {meals.map((meal, index) => (
              <Meal
                key={index}
                meal={meal}
                showReviewButton={false}
                showReservationbtn={true}
                variant="home"
              />
            ))}
          </div>
          <button
            className={styles["allMeal-btn"]}
            onClick={() => navigateAllMeal("/all-meals")}
          >
            See more food
          </button>
        </div>
      </main>
    </div>
  );
}

export default HomePage;
