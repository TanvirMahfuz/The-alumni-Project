import React, { useState } from "react";
import { companyInitials } from "../utils/jobs";

// The company's logo, or its initials on the same tile the events page uses for dates
function CompanyTile({ company, logo, size = "size-14" }) {
  const [broken, setBroken] = useState(false);
  return (
    <div
      aria-hidden="true"
      className={`grid ${size} shrink-0 place-items-center overflow-hidden rounded-xl bg-card shadow-sm ring-1 ring-black/5 dark:bg-white/5 dark:ring-white/10`}>
      {logo && !broken ? (
        <img src={logo} alt="" onError={() => setBroken(true)} className="size-full object-contain p-1.5" />
      ) : (
        <span className="text-lg font-bold tracking-tight text-primary">{companyInitials(company)}</span>
      )}
    </div>
  );
}

export default CompanyTile;
