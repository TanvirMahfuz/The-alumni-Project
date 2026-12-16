import React, { useState, useEffect, useRef } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { useUserStore } from "../../store/useUserStore";
import SearchBar from "./SearchBar/SearchBar";
import Logo from "./Logo/Logo";
import NavLinks from "./NavLinks/NavLinks";
import MobileMenu from "./MobileMenu/MobileMenu";
import LogoutButton from "./LogoutButton/LogoutButton";
import ThemeToggle from "./ThemeToggle/ThemeToggle";
import HistoryButtons from "./HistoryButtons/HistoryButtons";

const Navbar = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [hoverIndex, setHoverIndex] = useState(null);
  const { logOut, authUser } = useUserStore();
  const navigate = useNavigate();
  const location = useLocation();
  const mobileMenuRef = useRef(null);

  // Close the mobile menu on any click/tap outside it (the burger button is inside the ref,
  // so it still toggles), on Escape, and after navigating.
  useEffect(() => {
    if (!mobileMenuOpen) return;
    const handlePointerDown = (e) => {
      if (mobileMenuRef.current && !mobileMenuRef.current.contains(e.target)) {
        setMobileMenuOpen(false);
      }
    };
    const handleKeyDown = (e) => {
      if (e.key === "Escape") setMobileMenuOpen(false);
    };
    document.addEventListener("pointerdown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("pointerdown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [mobileMenuOpen]);

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location.pathname, location.search]);

  useEffect(() => {
    console.log(authUser ? "user logged in" : "no user logged in", authUser);
  }, [authUser]);

  const handleLogOut = async () => {
    const success = await logOut();
    if (success) {
      console.log("Logged out successfully");
      navigate("/login");
    } else {
      navigate("/");
    }
  };

  const navLinks = [
    {
      name: "Home",
      to: "/home",
      // Feed, Events and Hiring all live under Home
      match: ["/home", "/events", "/hiring"],
      icon: (
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="m2.25 12 8.954-8.955c.44-.439 1.152-.439 1.591 0L21.75 12M4.5 9.75v10.125c0 .621.504 1.125 1.125 1.125H9.75v-4.875c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21h4.125c.621 0 1.125-.504 1.125-1.125V9.75M8.25 21h8.25"
        />
      ),
    },
    {
      name: "Alumni",
      to: "/alumni",
      icon: (
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M18 18.72a9.094 9.094 0 0 0 3.741-.479 3 3 0 0 0-4.682-2.72m.94 3.198.001.031c0 .225-.012.447-.037.666A11.944 11.944 0 0 1 12 21c-2.17 0-4.207-.576-5.963-1.584A6.062 6.062 0 0 1 6 18.719m12 0a5.971 5.971 0 0 0-.941-3.197m0 0A5.995 5.995 0 0 0 12 12.75a5.995 5.995 0 0 0-5.058 2.772m0 0a3 3 0 0 0-4.681 2.72 8.986 8.986 0 0 0 3.74.477m.94-3.197a5.971 5.971 0 0 0-.94 3.197M15 6.75a3 3 0 1 1-6 0 3 3 0 0 1 6 0Zm6 3a2.25 2.25 0 1 1-4.5 0 2.25 2.25 0 0 1 4.5 0Zm-13.5 0a2.25 2.25 0 1 1-4.5 0 2.25 2.25 0 0 1 4.5 0Z"
        />
      ),
    },
    {
      name: "Faculty",
      to: "/faculty",
      icon: (
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M4.26 10.147a60.438 60.438 0 0 0-.491 6.347A48.62 48.62 0 0 1 12 20.904a48.62 48.62 0 0 1 8.232-4.41 60.46 60.46 0 0 0-.491-6.347m-15.482 0a50.636 50.636 0 0 0-2.658-.813A59.906 59.906 0 0 1 12 3.493a59.903 59.903 0 0 1 10.399 5.84c-.896.248-1.783.52-2.658.814m-15.482 0A50.717 50.717 0 0 1 12 13.489a50.702 50.702 0 0 1 7.74-3.342M6.75 15a.75.75 0 1 0 0-1.5.75.75 0 0 0 0 1.5Zm0 0v-3.675A55.378 55.378 0 0 1 12 8.443m-7.007 11.55A5.981 5.981 0 0 0 6.75 15.75v-1.5"
        />
      ),
    },
    {
      name: "Bubbles",
      to: "/chat",
      icon: (
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M8 10h.01M12 10h.01M16 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
        />
      ),
    },
  ];

  return (
    <nav className="flex items-center justify-between px-5 py-3 font-[Poppins] relative z-40">
      {/* The navbar's glass lives on its own layer: a blur on the nav itself would stop
          the search suggestions and mobile menu from blurring the page beneath them */}
      {/* While the burger menu is open the bar turns solid too, so bar and menu
          read as one opaque sheet over the page */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 -z-10 glass rounded-none ${
          mobileMenuOpen ? "max-lg:!bg-popover max-lg:![backdrop-filter:none]" : ""
        }`}
      />
      <Logo />
      <div className="flex-grow flex justify-center px-4">
        <HistoryButtons />
        <SearchBar />
        <ThemeToggle />
      </div>
      <NavLinks
        links={navLinks}
        hoverIndex={hoverIndex}
        setHoverIndex={setHoverIndex}
      />
      <LogoutButton authUser={authUser} handleLogOut={handleLogOut} />
      <div ref={mobileMenuRef} className="lg:hidden">
      <button
        type="button"
        aria-label="Toggle menu"
        aria-expanded={mobileMenuOpen}
        onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        className="lg:hidden text-gray-600 focus:outline-none dark:text-gray-300 cursor-pointer">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className="h-6 w-6"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor">
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="2"
            d="M4 6h16M4 12h16m-7 6h7"
          />
        </svg>
      </button>
      <MobileMenu
        open={mobileMenuOpen}
        navLinks={navLinks}
        authUser={authUser}
        handleLogOut={handleLogOut}
        onNavigate={() => setMobileMenuOpen(false)}
      />
      </div>
    </nav>
  );
};

export default Navbar;
