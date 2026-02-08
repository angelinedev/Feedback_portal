import "@/App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import LoginPage from "@/pages/LoginPage";
import StudentDashboard from "@/pages/StudentDashboard";
import FeedbackForm from "@/pages/FeedbackForm";
import FacultyDashboard from "@/pages/FacultyDashboard";
import FacultyReport from "@/pages/FacultyReport";

function App() {
  return (
    <div className="App">
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<LoginPage />} />
          <Route path="/student/dashboard" element={<StudentDashboard />} />
          <Route path="/student/feedback" element={<FeedbackForm />} />
          <Route path="/faculty/dashboard" element={<FacultyDashboard />} />
          <Route path="/faculty/report" element={<FacultyReport />} />
        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;
