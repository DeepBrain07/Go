import { useState } from "react";
import { useLocation } from "react-router-dom";

function RoleSelector() {
  const [selected, _setSelected] = useState("");
  const location = useLocation();

  // Extract role from path (e.g., "/admin" → "Admin")
  const pathRole = location.pathname.split("/")[1];
  let role =
    pathRole.charAt(0).toUpperCase() + pathRole.slice(1);

  const roles = { 1: "Admin", 2: "Vendor", 3: "Rider" };
  
  return (
    <div className="w-full cursor-pointer bg-bgColor flex items-center p-2 justify-center rounded-md">
      {Object.entries(roles).map(([id, name]) => (
        <div
          className={`px-2 sm:px-4 py-2 rounded-lg ${
            (selected || role) === name
              ? "bg-primary text-white"
              : ""
          }`}
          key={id}
        >
          {name}
        </div>
      ))}
    </div>
  );
}

export default RoleSelector;
