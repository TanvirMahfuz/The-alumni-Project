import React from "react";
import { PanelLeftClose, PanelLeftOpen } from "lucide-react";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";
import { useLocation, useNavigate } from "react-router-dom";
import Sidebar from "../../components/homepage/sidebar/Sidebar";
import SidebarRail from "../../components/homepage/sidebar/SidebarRail/SidebarRail.jsx";
import FloatingNav from "../../components/homepage/sidebar/FloatingNav/FloatingNav.jsx";
import Events from "../../components/homepage/event/Events.jsx";
import Mainbody from "../../components/homepage/Mainbody/Mainbody";
import Recruitment from "../../components/homepage/recruitment/Recruitment.jsx";

import {
  eventIcon,
  hiringIcon,
  homeIcon,
} from "../../assets/icons.jsx";
// Alumni and Faculty have their own pages, linked from the navbar
const menuItems = [
  { id: 0, Icon: homeIcon, label: "Feed", path: "/home" },
  { id: 2, Icon: eventIcon, label: "Events", path: "/events" },
  { id: 3, Icon: hiringIcon, label: "Hiring", path: "/hiring" },
];
const SIDEBAR_KEY = "sidebar";
// Same share of the window the sidebar had as a grid column: a third, a quarter on wide screens
const FULL_WIDTH = "w-[33.333vw] xl:w-[25vw]";

function Homepage() {
  // The URL decides the tab ("/" falls back to the feed), so each section is
  // linkable and survives refresh / back / forward
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const selectedTag =
    menuItems.find((item) => item.path === pathname.toLowerCase())?.id ?? 0;
  const setSelectedTag = (id) => {
    const item = menuItems.find((m) => m.id === id);
    if (item && item.path !== pathname.toLowerCase()) navigate(item.path);
  };

  // Sidebar: full, or collapsed to a floating icon rail. Once the user toggles it,
  // their choice sticks on every section; it starts expanded.
  const [sidebarPref, setSidebarPref] = React.useState(() => {
    const saved = localStorage.getItem(SIDEBAR_KEY);
    return saved === "collapsed" ? true : saved === "expanded" ? false : null;
  });
  const collapsed = sidebarPref ?? false;
  const toggleSidebar = () => {
    const next = !collapsed;
    setSidebarPref(next);
    localStorage.setItem(SIDEBAR_KEY, next ? "collapsed" : "expanded");
  };

  return (
    <div className="h-full w-full flex">
      {/* Width animates between the two states; the content beside it follows */}
      <aside
        aria-label="Sidebar"
        className={`relative hidden lg:block h-full shrink-0 overflow-hidden transition-[width] duration-300 ease-out motion-reduce:transition-none ${
          collapsed ? "w-24" : FULL_WIDTH
        }`}>
        {/* Full sidebar: fixed width so it never reflows mid-animation, just fades */}
        <div
          inert={collapsed}
          className={`absolute inset-y-0 left-0 ${FULL_WIDTH} h-full overflow-y-auto ps-3 pb-[4.5rem] transition-opacity duration-200 motion-reduce:transition-none ${
            collapsed ? "opacity-0" : "opacity-100 delay-100"
          }`}>
          <Sidebar {...{ menuItems, selectedTag, setSelectedTag }} />
        </div>

        {/* Floating rail, centred in the collapsed column */}
        <div
          inert={!collapsed}
          className={`absolute inset-y-0 left-0 w-24 flex items-center justify-center transition-opacity duration-200 motion-reduce:transition-none ${
            collapsed ? "opacity-100 delay-100" : "opacity-0"
          }`}>
          <SidebarRail {...{ menuItems, selectedTag, setSelectedTag }} />
        </div>

        {/* Same spot in both states, so it never jumps */}
        <Tooltip>
          <TooltipTrigger asChild>
            <button
              type="button"
              onClick={toggleSidebar}
              aria-expanded={!collapsed}
              aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
              className="absolute bottom-6 left-6 z-10 grid size-12 cursor-pointer place-items-center rounded-full glass text-muted-foreground transition-colors hover:bg-primary/10 hover:text-primary/70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
              {collapsed ? <PanelLeftOpen className="size-5" /> : <PanelLeftClose className="size-5" />}
            </button>
          </TooltipTrigger>
          <TooltipContent side="right" sideOffset={10}>
            {collapsed ? "Expand sidebar" : "Collapse sidebar"}
          </TooltipContent>
        </Tooltip>
      </aside>

      <div className="min-w-0 flex-1 h-full overflow-hidden">
        {selectedTag === 0 && <Mainbody />}
        {selectedTag === 2 && <Events />}
        {selectedTag === 3 && <Recruitment />}
      </div>
      <FloatingNav {...{ menuItems, selectedTag, setSelectedTag }} />
    </div>
  );
}

export default Homepage;
