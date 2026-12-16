import { Link } from "react-router-dom";
import { LogIn, LogOut } from "lucide-react";

const BASE =
  "group relative hidden lg:inline-flex items-center gap-1.5 ml-[100px] rounded-full text-sm font-semibold cursor-pointer select-none transition-[color,filter,scale] duration-200 ease-out motion-safe:hover:scale-105 motion-safe:active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background motion-reduce:transition-none";

// Tinted glass pills: green to log in, red to log out.
// Hover grows it slightly and lifts the tint; pressing squeezes it down.
const LogoutButton = ({ authUser, handleLogOut }) => {
  if (authUser) {
    return (
      <button
        type="button"
        onClick={handleLogOut}
        className={`${BASE} glass-tint [--tint:var(--destructive)] px-4 py-1.5 text-destructive hover:brightness-105 dark:hover:brightness-125`}>
        Log out
        <LogOut
          aria-hidden="true"
          className="size-4"
        />
      </button>
    );
  }

  return (
    <Link
      to="/login"
      className={`${BASE} glass-tint px-4 py-1.5 text-primary hover:brightness-105 dark:hover:brightness-125`}>
      Log in
      <LogIn aria-hidden="true" className="size-4" />
    </Link>
  );
};

export default LogoutButton;
