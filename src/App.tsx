import React from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Link,
  Navigate,
} from "react-router-dom";
import WeatherApp from "./components/WeatherApp.tsx";
import StudentList from "./components/StudentList.tsx";
import StudentDetail from "./components/StudentDetail.tsx";
import NewsApp from "./components/NewsApp.tsx";

function App() {
  return (
    <Router>
      <div style={{ padding: "20px", textAlign: "center" }}>
        <h1>Bài thực hành 02 - React TypeScript</h1>

        <nav style={{ marginBottom: "20px" }}>
          <Link to="/weather">Bài 1 </Link> | <Link to="/students">Bài 2 </Link>{" "}
          | <Link to="/news">Bài 3 </Link>
        </nav>

        <Routes>
          <Route path="/" element={<Navigate to="/" replace />} />
          <Route path="/weather" element={<WeatherApp />} />
          <Route path="/students" element={<StudentList />} />
          <Route path="/students/:id" element={<StudentDetail />} />
          <Route path="/news" element={<NewsApp />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
