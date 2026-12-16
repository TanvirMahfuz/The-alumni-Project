import { Link } from "react-router-dom";
import { useThemeStore } from "../../../store/useThemeStore";

// The logo artwork is blue; this shifts it to the app's green without new image files.
// Greys and the wordmark's dark/white text are unaffected by a hue shift.
const TINT = "[filter:hue-rotate(-52deg)_saturate(0.8)_brightness(1.05)]";

const Logo = () => {
  const { isDark } = useThemeStore();

  return (
    <>
      <Link to="/" className="hidden xl:flex text-2xl">
        {isDark ? (
          <img src="/connect_dark_desktop.png" width="160px" alt="Connect home" className={TINT} />
        ) : (
          <img src="/connect_light_desktop.png" width="160px" alt="Connect home" className={TINT} />
        )}
      </Link>
      <Link to="/" className="flex xl:hidden sm:flex text-2xl mr-2">
        {isDark ? (
          <img src="/connect_dark_mobile_2.png" width="36px" alt="Connect home" className={TINT} />
        ) : (
          <img src="/connect_light_mobile_2.png" width="36px" alt="Connect home" className={TINT} />
        )}
      </Link>
    </>
  );
};

export default Logo;
