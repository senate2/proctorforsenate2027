import React from "react";

const COLOR_URL = "https://base44.app/api/apps/6a63c589baef1c0ff8f6746f/files/mp/public/6a63c589baef1c0ff8f6746f/e2e61eff6_logo-color.png";
const WHITE_URL = "https://base44.app/api/apps/6a63c589baef1c0ff8f6746f/files/mp/public/6a63c589baef1c0ff8f6746f/a1711303d_logo-white.png";

export default function Logo({ variant = "color", className = "" }) {
  const src = variant === "white" ? WHITE_URL : COLOR_URL;
  return (
    <img
      src={src}
      alt="Georgio Proctor for Senate"
      className={`h-9 md:h-10 w-auto ${className}`}
    />
  );
}