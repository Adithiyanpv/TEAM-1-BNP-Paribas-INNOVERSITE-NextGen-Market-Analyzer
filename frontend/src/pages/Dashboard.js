import React from "react";
import { useNavigate } from "react-router-dom";

function Dashboard() {
  const navigate = useNavigate();

  return (
    <div
      style={{
        background: "linear-gradient(135deg, #ffffff 0%, #f7f7f7 100%)",
        minHeight: "100vh",
        fontFamily: "'Inter', 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
        color: "#1b1b1b"
      }}
    >
      {/* Hero Section */}
      <div
        style={{
          padding: "80px 40px",
          textAlign: "center",
          background: "#ffffff",
          boxShadow: "0 4px 20px rgba(0, 0, 0, 0.05)"
        }}
      >
        <h1
          style={{
            fontSize: "3.5rem",
            fontWeight: "700",
            marginBottom: "0",
            background: "linear-gradient(135deg, #008E5B 0%, #00B074 60%, #00D68F 100%)",
            backgroundClip: "text",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
          }}
        >
          Professional Financial Analysis
        </h1>

        <p
          style={{
            marginTop: "24px",
            fontSize: "1.3rem",
            color: "#4f4f4f",
            maxWidth: "800px",
            margin: "24px auto 0 auto",
            lineHeight: "1.6",
          }}
        >
          Analyze stocks and portfolios with advanced metrics and insights.<br />
          Make informed investment decisions with our comprehensive evaluation tools.
        </p>

        {/* Action Buttons */}
        <div
          style={{
            marginTop: "48px",
            display: "flex",
            gap: "32px",
            justifyContent: "center",
            flexWrap: "wrap",
          }}
        >
          {/* Analyze Stocks Button */}
          <button
            style={{
              padding: "16px 40px",
              background: "linear-gradient(135deg, #00A86B 0%, #00B67A 100%)",
              color: "#ffffff",
              fontWeight: "600",
              border: "2px solid rgba(0, 174, 115, 0.3)",
              borderRadius: "12px",
              fontSize: "1.1rem",
              cursor: "pointer",
              transition: "all 0.3s ease",
              boxShadow: "0 8px 32px rgba(0, 174, 115, 0.2)",
              textTransform: "uppercase",
              letterSpacing: "0.5px",
            }}
            onClick={() => navigate("/stock-analysis")}
            onMouseEnter={(e) => {
              e.target.style.background =
                "linear-gradient(135deg, #00B67A 0%, #00D68F 100%)";
              e.target.style.transform = "translateY(-2px)";
              e.target.style.boxShadow = "0 12px 40px rgba(0, 174, 115, 0.4)";
            }}
            onMouseLeave={(e) => {
              e.target.style.background =
                "linear-gradient(135deg, #00A86B 0%, #00B67A 100%)";
              e.target.style.transform = "translateY(0)";
              e.target.style.boxShadow = "0 8px 32px rgba(0, 174, 115, 0.2)";
            }}
          >
            Analyze Stocks
          </button>

          {/* Portfolio Analysis Button */}
          <button
            style={{
              padding: "16px 40px",
              background: "linear-gradient(135deg, #e8f5e9 0%, #c8e6c9 100%)",
              color: "#008E5B",
              fontWeight: "600",
              border: "2px solid #c8e6c9",
              borderRadius: "12px",
              fontSize: "1.1rem",
              cursor: "pointer",
              transition: "all 0.3s ease",
              boxShadow: "0 8px 32px rgba(0, 0, 0, 0.1)",
              textTransform: "uppercase",
              letterSpacing: "0.5px",
            }}
            onClick={() => navigate("/portfolio-analysis")}
            onMouseEnter={(e) => {
              e.target.style.background =
                "linear-gradient(135deg, #00A86B 0%, #00C57C 100%)";
              e.target.style.color = "#ffffff";
              e.target.style.transform = "translateY(-2px)";
              e.target.style.boxShadow = "0 12px 40px rgba(0, 174, 115, 0.4)";
            }}
            onMouseLeave={(e) => {
              e.target.style.background =
                "linear-gradient(135deg, #e8f5e9 0%, #c8e6c9 100%)";
              e.target.style.color = "#008E5B";
              e.target.style.transform = "translateY(0)";
              e.target.style.boxShadow = "0 8px 32px rgba(0, 0, 0, 0.1)";
            }}
          >
            Portfolio Analysis
          </button>
        </div>
      </div>

      {/* Features Section */}
      <div
        style={{
          background: "linear-gradient(135deg, #f7f7f7 0%, #ffffff 100%)",
          padding: "80px 40px",
          position: "relative",
        }}
      >
        <div
          style={{
            position: "absolute",
            top: "0",
            left: "0",
            right: "0",
            height: "2px",
            background:
              "linear-gradient(90deg, transparent 0%, #00B074 50%, transparent 100%)",
          }}
        ></div>

        <h2
          style={{
            textAlign: "center",
            fontSize: "2.8rem",
            fontWeight: "700",
            color: "#008E5B",
            marginBottom: "16px",
          }}
        >
          Powerful Analysis Tools
        </h2>

        <p
          style={{
            textAlign: "center",
            color: "#4f4f4f",
            fontSize: "1.2rem",
            margin: "16px auto 60px auto",
            maxWidth: "600px",
            lineHeight: "1.5",
          }}
        >
          Get comprehensive insights into your investments with our professional-grade analysis tools.
        </p>

        {/* Feature Cards */}
        <div
          style={{
            display: "flex",
            justifyContent: "center",
            gap: "48px",
            marginTop: "48px",
            flexWrap: "wrap",
          }}
        >
          {/* Stock Evaluation Card */}
          <div
            style={{
              background: "#ffffff",
              padding: "48px 40px",
              borderRadius: "20px",
              boxShadow: "0 10px 40px rgba(0, 0, 0, 0.08)",
              border: "1px solid rgba(0, 174, 115, 0.15)",
              minWidth: "280px",
              textAlign: "center",
              transition: "all 0.3s ease",
              cursor: "pointer",
            }}
            onClick={() => navigate("/stock-analysis")}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = "translateY(-8px)";
              e.currentTarget.style.boxShadow =
                "0 25px 60px rgba(0, 174, 115, 0.2)";
              e.currentTarget.style.border =
                "1px solid rgba(0, 174, 115, 0.3)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = "translateY(0)";
              e.currentTarget.style.boxShadow =
                "0 10px 40px rgba(0, 0, 0, 0.08)";
              e.currentTarget.style.border =
                "1px solid rgba(0, 174, 115, 0.15)";
            }}
          >
            <div
              style={{
                fontSize: "3rem",
                marginBottom: "24px",
                background: "linear-gradient(135deg, #00A86B 0%, #00D68F 100%)",
                borderRadius: "50%",
                width: "80px",
                height: "80px",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                margin: "0 auto 24px auto",
                boxShadow: "0 0 30px rgba(0, 174, 115, 0.25)",
                color: "#ffffff",
              }}
            >
              📈
            </div>
            <div
              style={{
                color: "#1b1b1b",
                fontSize: "1.4rem",
                fontWeight: "700",
                marginBottom: "16px",
              }}
            >
              Stock Evaluation
            </div>
            <div
              style={{
                color: "#4f4f4f",
                fontSize: "1.1rem",
                lineHeight: "1.4",
              }}
            >
              Comprehensive fundamental analysis
            </div>
          </div>

          {/* Portfolio Analysis Card */}
          <div
            style={{
              background: "#ffffff",
              padding: "48px 40px",
              borderRadius: "20px",
              boxShadow: "0 10px 40px rgba(0, 0, 0, 0.08)",
              border: "1px solid rgba(0, 174, 115, 0.15)",
              minWidth: "280px",
              textAlign: "center",
              transition: "all 0.3s ease",
              cursor: "pointer",
            }}
            onClick={() => navigate("/portfolio-analysis")}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = "translateY(-8px)";
              e.currentTarget.style.boxShadow =
                "0 25px 60px rgba(0, 174, 115, 0.2)";
              e.currentTarget.style.border =
                "1px solid rgba(0, 174, 115, 0.3)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = "translateY(0)";
              e.currentTarget.style.boxShadow =
                "0 10px 40px rgba(0, 0, 0, 0.08)";
              e.currentTarget.style.border =
                "1px solid rgba(0, 174, 115, 0.15)";
            }}
          >
            <div
              style={{
                fontSize: "3rem",
                marginBottom: "24px",
                background: "linear-gradient(135deg, #00C57C 0%, #00E89B 100%)",
                borderRadius: "50%",
                width: "80px",
                height: "80px",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                margin: "0 auto 24px auto",
                boxShadow: "0 0 30px rgba(0, 174, 115, 0.25)",
                color: "#ffffff",
              }}
            >
              📊
            </div>
            <div
              style={{
                color: "#1b1b1b",
                fontSize: "1.4rem",
                fontWeight: "700",
                marginBottom: "16px",
              }}
            >
              Portfolio Analysis
            </div>
            <div
              style={{
                color: "#4f4f4f",
                fontSize: "1.1rem",
                lineHeight: "1.4",
              }}
            >
              Diversification and overlap insights
            </div>
          </div>
        </div>
      </div>

      {/* BNP Paribas Footer */}
      <div
        style={{
          background: "linear-gradient(135deg, #008E5B 0%, #00A86B 100%)",
          padding: "60px 40px 40px 40px",
          color: "#ffffff"
        }}
      >
        <div
          style={{
            maxWidth: "1200px",
            margin: "0 auto",
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
            gap: "40px",
            marginBottom: "40px"
          }}
        >
          <div>
            <h3
              style={{
                fontSize: "1.5rem",
                fontWeight: "700",
                marginBottom: "20px",
                color: "#ffffff"
              }}
            >
              BNP Paribas
            </h3>
            <p
              style={{
                fontSize: "1rem",
                lineHeight: "1.6",
                opacity: "0.9",
                marginBottom: "20px"
              }}
            >
              Leading global financial services provider offering comprehensive investment solutions and advanced analytics tools.
            </p>
            <div
              style={{
                fontSize: "0.9rem",
                opacity: "0.8"
              }}
            >
              Professional Financial Analysis Platform
            </div>
          </div>

          <div>
            <h4
              style={{
                fontSize: "1.2rem",
                fontWeight: "600",
                marginBottom: "16px",
                color: "#ffffff"
              }}
            >
              Our Services
            </h4>
            <ul
              style={{
                listStyle: "none",
                padding: "0",
                margin: "0"
              }}
            >
              <li style={{ marginBottom: "8px", opacity: "0.9" }}>Stock Analysis & Evaluation</li>
              <li style={{ marginBottom: "8px", opacity: "0.9" }}>Portfolio Management</li>
              <li style={{ marginBottom: "8px", opacity: "0.9" }}>Risk Assessment</li>
              <li style={{ marginBottom: "8px", opacity: "0.9" }}>Investment Advisory</li>
            </ul>
          </div>

          <div>
            <h4
              style={{
                fontSize: "1.2rem",
                fontWeight: "600",
                marginBottom: "16px",
                color: "#ffffff"
              }}
            >
              Contact Information
            </h4>
            <div style={{ opacity: "0.9" }}>
              <div style={{ marginBottom: "8px" }}>Email: analytics@bnpparibas.com</div>
              <div style={{ marginBottom: "8px" }}>Phone: +91 (022) 6112-8000</div>
              <div style={{ marginBottom: "8px" }}>Address: Mumbai, India</div>
            </div>
          </div>
        </div>

        <div
          style={{
            borderTop: "1px solid rgba(255, 255, 255, 0.2)",
            paddingTop: "30px",
            textAlign: "center"
          }}
        >
          <div
            style={{
              fontSize: "0.9rem",
              opacity: "0.8",
              marginBottom: "10px"
            }}
          >
            © 2024 BNP Paribas. All rights reserved.
          </div>
          <div
            style={{
              fontSize: "0.8rem",
              opacity: "0.7"
            }}
          >
            Professional Investment Analysis Platform | Regulated by Financial Authorities
          </div>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;