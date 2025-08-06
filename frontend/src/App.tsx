import { Routes, Route } from "react-router-dom";
import Header from "./components/Header";
import Home from "./Pages/Home";
import Login from "./Pages/Login";
import Chat from "./Pages/Chat";
import Signup from "./Pages/Signup";
import { useAuth } from "./context/AuthContext";

function App() {
  const auth=useAuth();
  return (
    <main>
      <Header />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
         {auth?.isLoggedIn && auth.user && (
          <Route path="/chat" element={<Chat />} />
        )}
        <Route path="/chat" element={<Chat />} />
        <Route path="/*" element={<Home />} />
      </Routes>
    </main>
  );
}

export default App;
