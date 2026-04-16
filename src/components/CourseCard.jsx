import styles from "./CourseCard.module.css";

export default function CourseCard({ title, description, level, featured }) {

  const getLevelClass = () => {
    if (level === "Beginner") return styles.beginner;
    if (level === "Intermediate") return styles.intermediate;
    if (level === "Advanced") return styles.advanced;
  };

    return (
    <div className={`${styles.card} ${featured ? styles.featured : ""}`}>
      <h2>{title}</h2>
      <p>{description}</p>

      <span className={`${styles.badge} ${getLevelClass()}`}>
        {level}
      </span>
    </div>
  );
}