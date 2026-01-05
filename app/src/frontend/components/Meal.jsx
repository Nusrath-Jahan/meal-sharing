import React from "react";
import { useNavigate } from "react-router-dom";
import styles from "./Meal.module.css";

const Meal = ({
  meal,
  variant = "default",
  showReviewbtn = true,
  showReservationbtn = true,
  
}) => {
  const navigate = useNavigate();

  // Construct the image path based on the meal title
  // Assuming the images are stored in a public directory
  const imagePath = `/images/${meal.title.replace(/\s+/g, "_")}.jpg`;

  return (
    <div
      className={`${styles["meal-card"]} ${styles[`meal-card--${variant}`]}`}
    >
      {meal?.title && (
        <>
          <img
            src={imagePath}
            alt={meal.title}
            className={styles["meal-image"]}
          />
          <h1 className={styles["meal-title"]}>{meal.title}</h1>
          <strong className={styles["meal-avail"]}>
            Available Spots:
          </strong>{" "}
          {meal.available_spots}
          <p className={styles["meal-description"]}>{meal.description}</p>
          <p className={styles["meal-price"]}>{`Price: $${meal.price}`}</p>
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
      <p></p>
    </div>
  );
};

export default Meal;
