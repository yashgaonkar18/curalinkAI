import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import ChatPage from "./pages/ChatPage";
import AuthPage from "./pages/AuthPage";
import { useAuthStore } from "./store/useAuthStore";

function App() {
  const { user } = useAuthStore();

  return (
    <Router>
      <Routes>
        <Route path="/auth" element={!user ? <AuthPage /> : <Navigate to="/" />} />
        <Route path="/" element={user ? <ChatPage /> : <Navigate to="/auth" />} />
      </Routes>
    </Router>
  );
}

export default App;