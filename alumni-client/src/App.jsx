import { useEffect } from "react";
import "./App.css";
import { BrowserRouter, Navigate, Route, Routes, useLocation } from "react-router-dom";
import Homepage from "./pages/Homepage/Homepage";
import Faculty from "./components/homepage/faculty/Faculty.jsx";
import Alumni from "./components/homepage/alumni/AlumniList/AlumniList.jsx";
import Navbar from "./components/navbar/Navbar";
import Chatpage from "./pages/Chatpage/Chatpage";
import Profilepage from "./pages/Profilepage/Profilepage";
import LogIn from "./pages/LogIn/LogIn";
import Register from "./pages/Register/Register";
import ErrorBoundary from "./components/common/ErrorBoundary/ErrorBoundary";

import { useUserStore } from "./store/useUserStore";

// Waits for the first auth check, then redirects logged-out users to /login
function RequireAuth({ children }) {
  const { authUser, isCheckingAuth } = useUserStore();
  if (isCheckingAuth) return null;
  return authUser ? children : <Navigate to="/login" replace />;
}

// Login/register pages send already-logged-in users home
function GuestOnly({ children }) {
  const { authUser, isCheckingAuth } = useUserStore();
  if (isCheckingAuth) return null;
  return authUser ? <Navigate to="/" replace /> : children;
}

// The old /search?category=&value= page was replaced by the navbar search;
// send old links to the same results on the Alumni page
function SearchRedirect() {
  const value = new URLSearchParams(useLocation().search).get("value") ?? "";
  return <Navigate to={value ? `/alumni?q=${encodeURIComponent(value)}` : "/alumni"} replace />;
}

function AppRoutes() {
  const location = useLocation();
  return (
    <ErrorBoundary resetKey={location.pathname}>
      <Routes>
        <Route path="/" element={<Homepage />} />
        {["/home", "/events", "/hiring"].map((path) => (
          <Route key={path} path={path} element={<Homepage />} />
        ))}
        <Route path="/alumni" element={<Alumni />} />
        <Route path="/faculty" element={<Faculty />} />
        <Route path="/register" element={<GuestOnly><Register /></GuestOnly>} />
        <Route path="/login" element={<GuestOnly><LogIn /></GuestOnly>} />
        <Route path="/chat" element={<RequireAuth><Chatpage /></RequireAuth>} />
        <Route path="/search" element={<SearchRedirect />} />
        <Route path="/profile/:id" element={<Profilepage />} />
      </Routes>
    </ErrorBoundary>
  );
}

function App() {
  const { getAuthUser } = useUserStore();
  useEffect(() => {
    getAuthUser();
  }, [getAuthUser]);

  return (
    <BrowserRouter>
      {/* The window never scrolls: the frame is exactly the viewport height, and only
          the page area (or panels inside it) scroll. */}
      <div className="relative isolate flex h-dvh flex-col overflow-hidden">
      {/* Soft colour behind every page, so the glass panels have something to frost */}
      <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
        <div className="absolute -left-32 top-[8%] size-[32rem] rounded-full bg-primary/20 blur-3xl dark:bg-primary/15" />
        <div className="absolute right-[-10rem] top-[30%] size-[36rem] rounded-full bg-primary/15 blur-3xl dark:bg-primary/10" />
        <div className="absolute bottom-[-8rem] left-[30%] size-[30rem] rounded-full bg-signal/15 blur-3xl dark:bg-signal/[0.07]" />
      </div>
        <div className="shrink-0">
          <Navbar />
        </div>
        <main className="relative min-h-0 flex-1 overflow-y-auto">
          <AppRoutes />
        </main>
      </div>
    </BrowserRouter>
  );
}

export default App;
