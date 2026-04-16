import "../app/globals.css";


export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">
        <p>
          © {new Date().getFullYear()} <strong>CourseFlow</strong>. All rights reserved.
        </p>
      </div>
      
    </footer>
  );
}