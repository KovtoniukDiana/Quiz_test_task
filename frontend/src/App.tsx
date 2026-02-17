import { Routes, Route } from "react-router-dom";
import MainPage from "./pages/mainPage";
import CreatePage from "./pages/createPage";
import QuizDetailsPage from "./pages/quizDetails";

function App() {
  return (
    <Routes>
        <Route path="/" element={<MainPage />} />
        <Route path="/create" element={<CreatePage />} />
        <Route path="/:id" element={<QuizDetailsPage />} />
    </Routes>

    
  );
}

export default App;
