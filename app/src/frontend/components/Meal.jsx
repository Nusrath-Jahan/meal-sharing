import React from "react";
import { useNavigate } from "react-router-dom";
import styles from "./Meal.module.css";

const Meal = ({
  meal,
  variant = "default", // This allows "home" or "all-meals" styling
  showReviewbtn = true,
  showReservationbtn = true,
}) => {
  const navigate = useNavigate();

  // Construct the image path
  const imagePath = `/images/${meal.title?.replace(/\s+/g, "_")}.jpg`;

  return (
    <div className={`${styles["meal-card"]} ${styles[`meal-card--${variant}`]}`}>
      {meal?.title && (
        <>
          <img
            src={imagePath}
            alt={meal.title}
            className={styles["meal-image"]}
          />
          <h1 className={styles["meal-title"]}>{meal.title}</h1>
          
          <div className={styles["meal-details"]}>
            <strong className={styles["meal-avail"]}>Available Spots: </strong>
            <span>{meal.available_spots ?? "N/A"}</span>
          </div>

          <p className={styles["meal-description"]}>{meal.description}</p>
          <p className={styles["meal-price"]}>Price: ${meal.price}</p>
        </>
      )}

      <div className={styles["meal-btn"]}>
        {showReservationbtn && meal?.id && (
          <button
            className={styles["res-btn"]}
            onClick={() => navigate(`/reservation/${meal.id}`)}
          >
            Reservation
          </button>
        )}
        {showReviewbtn && meal?.id && (
          <button
            className={styles["res-btn"]}
            onClick={() => navigate(`/review/${meal.id}`)}
          >
            Review
          </button>
        )}
      </div>
    </div>
  );
};

export default Meal;