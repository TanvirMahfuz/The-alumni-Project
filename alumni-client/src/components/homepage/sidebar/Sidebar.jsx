import React from "react";
import MiniProfile from "../sidebar/Miniprofile/Miniprofile.jsx";
import Menublock from "../sidebar/Menublock/Menublock.jsx";
import Companies from "../sidebar/Companies/Companies.jsx";
function Sidebar({ menuItems, selectedTag, setSelectedTag }) {
  return (
    // Drawn at 90%: the profile card and menu felt oversized next to the
    // right-hand panel. zoom keeps the column width and scales everything inside.
    <div className="space-y-4 m-4 [zoom:0.9]">
      <MiniProfile />
      <Menublock {...{ menuItems, selectedTag, setSelectedTag }} />
      {/* <Companies /> */}
    </div>
  );
}

export default Sidebar;
