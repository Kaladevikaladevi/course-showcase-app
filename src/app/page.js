import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import CourseCard from "@/components/CourseCard";
import "./globals.css";

export default function Home() {

  const courses = [
    { title: "React", description: "UI Development", level: "Beginner" },
    { title: "Next.js", description: "Fullstack Framework", level: "Intermediate" },
    { title: "Node.js", description: "Backend Development", level: "Advanced" },
    { title: "Express.js", description: "Server Framework", level: "Intermediate" },
    { title: "TypeScript", description: "Typed JavaScript", level: "Advanced", featured: true }, 
    { title: "MongoDB", description: "Database", level: "Beginner" },
    { title: "GraphQL", description: "API Query Language", level: "Intermediate" },
    { title: "Docker", description: "Containerization", level: "Advanced" },
    { title: "AWS", description: "Cloud Services", level: "Advanced" },
  ];

  return (
    <div>
      <Navbar />

      <main className="main-container">
        <h1 className="heading">Welcome to CourseFlow..!</h1>
        <p className="subheading">
          Explore our collection of courses and find the perfect one for you.
        </p>

        {/* 🔥 Responsive Grid */}
        <div className="course-grid">
          {courses.map((course, index) => (
            <CourseCard key={index} {...course} />
          ))}
        </div>
      </main>

      <Footer />
    </div>
  );
}