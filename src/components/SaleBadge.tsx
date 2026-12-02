import React from "react";

export const SaleBadge: React.FC<{ className?: string }> = ({ className = "" }) => (
  <span className={`sale-badge ${className}`} aria-label="30 percent off">
    30% OFF
  </span>
);

export default SaleBadge;
