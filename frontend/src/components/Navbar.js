// import React from "react";
// import { Link, useLocation } from "react-router-dom";

// function Navbar() {
//   const location = useLocation();
//   return (
//     <nav style={{
//       display: "flex",
//       alignItems: "center",
//       justifyContent: "space-between",
//       background: "#fff",
//       height: "56px",
//       padding: "0 32px",
//       borderBottom: "1px solid #f0f0f0"
//     }}>
//       <div style={{ display: "flex", alignItems: "center" }}>
//         <span style={{ fontWeight: "bold", fontSize: 22, color: "#3566E7", marginRight: 16 }}>
//           <span style={{ marginRight: 8 }}>&#128202;</span>
//           FinAnalyzer
//         </span>
//       </div>
//       <div style={{ display: "flex", gap: "24px" }}>
//         <Link
//           to="/"
//           style={{
//             padding: "7px 18px",
//             borderRadius: 7,
//             textDecoration: "none",
//             background: location.pathname === "/" ? "#3566E7" : "transparent",
//             color: location.pathname === "/" ? "#fff" : "#3566E7",
//             fontWeight: "500"
//           }}
//         >
//           Dashboard
//         </Link>
//         <Link
//           to="/stock-analysis"
//           style={{
//             textDecoration: "none",
//             color: "#3566E7",
//             fontWeight: "500"
//           }}
//         >
//           Stock Analysis
//         </Link>
//         <Link
//           to="/portfolio-analysis"
//           style={{
//             textDecoration: "none",
//             color: "#3566E7",
//             fontWeight: "500"
//           }}
//         >
//           Portfolio Analysis
//         </Link>
//       </div>
//     </nav>
//   );
// }

// export default Navbar;



import React from "react";
import { Link, useLocation } from "react-router-dom";

function Navbar() {
  const location = useLocation();

  const getLinkStyle = (path) => ({
    padding: "10px 20px",
    borderRadius: "8px",
    textDecoration: "none",
    background: location.pathname === path
      ? "linear-gradient(135deg, #43a047 0%, #66bb6a 100%)"
      : "transparent",
    color: location.pathname === path ? "#ffffff" : "#2e7d32",
    fontWeight: "600",
    fontSize: "14px",
    textTransform: "uppercase",
    letterSpacing: "0.5px",
    transition: "all 0.3s ease",
    border: location.pathname === path
      ? "2px solid rgba(67, 160, 71, 0.4)"
      : "2px solid transparent",
    boxShadow: location.pathname === path
      ? "0 3px 10px rgba(67, 160, 71, 0.3)"
      : "none",
  });

  return (
    <nav
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        backgroundColor: "#ffffff",
        height: "70px",
        padding: "0 40px",
        borderBottom: "1px solid rgba(0, 0, 0, 0.1)",
        boxShadow: "0 2px 8px rgba(0, 0, 0, 0.1)",
        fontFamily: "'Inter', 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
        position: "sticky",
        top: 0,
        zIndex: 1000,
      }}
    >
      {/* Logo */}
      <div style={{ display: "flex", alignItems: "center" }}>
        <Link
          to="/"
          style={{
            fontWeight: "800",
            fontSize: "24px",
            color: "#2e7d32",
            textDecoration: "none",
            display: "flex",
            alignItems: "center",
          }}
        >
          <span
            style={{
              marginRight: "10px",
              fontSize: "28px",
              color: "#43a047",
              filter: "drop-shadow(0 0 4px rgba(67, 160, 71, 0.4))",
            }}
          >
            📈
          </span>
          FinAnalyzer
        </Link>
      </div>

      {/* Navigation Links */}
      <div style={{ display: "flex", gap: "10px", alignItems: "center" }}>
        <Link
          to="/"
          style={getLinkStyle("/")}
          onMouseEnter={(e) => {
            if (location.pathname !== "/") {
              e.target.style.background = "rgba(67, 160, 71, 0.1)";
              e.target.style.color = "#1b5e20";
              e.target.style.border = "2px solid rgba(67, 160, 71, 0.3)";
            }
          }}
          onMouseLeave={(e) => {
            if (location.pathname !== "/") {
              e.target.style.background = "transparent";
              e.target.style.color = "#2e7d32";
              e.target.style.border = "2px solid transparent";
            }
          }}
        >
          Dashboard
        </Link>

        <Link
          to="/stock-analysis"
          style={getLinkStyle("/stock-analysis")}
          onMouseEnter={(e) => {
            if (location.pathname !== "/stock-analysis") {
              e.target.style.background = "rgba(67, 160, 71, 0.1)";
              e.target.style.color = "#1b5e20";
              e.target.style.border = "2px solid rgba(67, 160, 71, 0.3)";
            }
          }}
          onMouseLeave={(e) => {
            if (location.pathname !== "/stock-analysis") {
              e.target.style.background = "transparent";
              e.target.style.color = "#2e7d32";
              e.target.style.border = "2px solid transparent";
            }
          }}
        >
          Stock Analysis
        </Link>

        <Link
          to="/portfolio-analysis"
          style={getLinkStyle("/portfolio-analysis")}
          onMouseEnter={(e) => {
            if (location.pathname !== "/portfolio-analysis") {
              e.target.style.background = "rgba(67, 160, 71, 0.1)";
              e.target.style.color = "#1b5e20";
              e.target.style.border = "2px solid rgba(67, 160, 71, 0.3)";
            }
          }}
          onMouseLeave={(e) => {
            if (location.pathname !== "/portfolio-analysis") {
              e.target.style.background = "transparent";
              e.target.style.color = "#2e7d32";
              e.target.style.border = "2px solid transparent";
            }
          }}
        >
          Portfolio Analysis
        </Link>
      </div>
    </nav>
  );
}

export default Navbar;
