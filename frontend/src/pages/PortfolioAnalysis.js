import React, { useState, useEffect } from "react";
import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  ResponsiveContainer,
  LineChart,
  Line,
  RadialBarChart,
  RadialBar
} from "recharts";

// Enhanced color palette
const COLORS = ["#00a859", "#008746", "#66c992", "#059669", "#d97706", "#dc2626"];

const BNP_COLORS = {
  primary: '#00a859',
  primaryDark: '#008746',
  primaryLight: '#66c992',
  secondary: '#f8fcf9',
  accent: '#e6f7ed',
  text: '#064420',
  textLight: '#4a7c59',
  white: '#ffffff',
  success: '#059669',
  warning: '#d97706',
  danger: '#dc2626'
};

// Custom SVG Icons
const IconTrendingUp = () => (
  <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="22,7 13.5,15.5 8.5,10.5 2,17"></polyline>
    <polyline points="16,7 22,7 22,13"></polyline>
  </svg>
);

const IconPieChart = () => (
  <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M21.21 15.89A10 10 0 1 1 8 2.83"></path>
    <path d="m22 12-8.38-8.38-2.83-2.83"></path>
  </svg>
);

const IconBarChart = () => (
  <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <line x1="12" y1="20" x2="12" y2="10"></line>
    <line x1="18" y1="20" x2="18" y2="4"></line>
    <line x1="6" y1="20" x2="6" y2="16"></line>
  </svg>
);

const IconActivity = ({ size = 20 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="22,12 18,12 15,21 9,3 6,12 2,12"></polyline>
  </svg>
);

const styles = {
  container: {
    maxWidth: 1400,
    margin: '2rem auto',
    fontFamily: "'Inter', 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
    padding: '2rem',
    backgroundColor: BNP_COLORS.white,
    borderRadius: 16,
    boxShadow: '0 25px 80px rgba(0,0,0,0.08)',
    color: BNP_COLORS.text,
    minHeight: '100vh'
  },
  header: {
    textAlign: 'center',
    marginBottom: '3rem',
    padding: '2rem 0',
    background: `linear-gradient(135deg, ${BNP_COLORS.primary} 0%, ${BNP_COLORS.primaryDark} 100%)`,
    margin: '-2rem -2rem 3rem -2rem',
    borderRadius: '16px 16px 0 0',
    color: BNP_COLORS.white
  },
  title: {
    fontSize: '3rem',
    fontWeight: 800,
    margin: 0,
    letterSpacing: '-0.02em',
    textShadow: '0 2px 4px rgba(0,0,0,0.1)'
  },
  subtitle: {
    fontSize: '1.2rem',
    margin: '1rem 0 0 0',
    fontWeight: 400,
    opacity: 0.9
  },
  formSection: {
    backgroundColor: BNP_COLORS.secondary,
    padding: '2rem',
    borderRadius: 16,
    marginBottom: '3rem',
    border: `2px solid ${BNP_COLORS.accent}`,
    boxShadow: '0 8px 32px rgba(0,168,89,0.1)'
  },
  formGrid: {
    display: 'flex',
    gap: '1.5rem',
    alignItems: 'center',
    flexWrap: 'wrap',
    justifyContent: 'center'
  },
  selectWrapper: {
    flex: 1,
    minWidth: 250,
    maxWidth: 300
  },
  selectLabel: {
    display: 'block',
    fontSize: '1rem',
    fontWeight: 600,
    color: BNP_COLORS.text,
    marginBottom: '0.5rem'
  },
  select: {
    width: '100%',
    padding: '14px 16px',
    fontSize: '1.1rem',
    border: `2px solid ${BNP_COLORS.accent}`,
    borderRadius: 12,
    outline: 'none',
    appearance: 'none',
    backgroundColor: BNP_COLORS.white,
    cursor: 'pointer',
    transition: 'all 0.2s ease',
    boxShadow: '0 2px 8px rgba(0,0,0,0.05)',
    backgroundImage: `url("data:image/svg+xml,%3csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 20 20'%3e%3cpath stroke='%2300a859' stroke-linecap='round' stroke-linejoin='round' stroke-width='1.5' d='m6 8 4 4 4-4'/%3e%3c/svg%3e")`,
    backgroundPosition: 'right 12px center',
    backgroundRepeat: 'no-repeat',
    backgroundSize: '16px',
    paddingRight: '40px'
  },
  button: {
    padding: '14px 32px',
    fontSize: '1.1rem',
    color: BNP_COLORS.white,
    backgroundColor: BNP_COLORS.primary,
    border: 'none',
    borderRadius: 12,
    cursor: 'pointer',
    fontWeight: 600,
    transition: 'all 0.2s ease',
    display: 'flex',
    alignItems: 'center',
    gap: '0.75rem',
    minWidth: 160,
    justifyContent: 'center',
    boxShadow: '0 4px 16px rgba(0,168,89,0.3)',
    whiteSpace: 'nowrap'
  },
  buttonDisabled: {
    backgroundColor: BNP_COLORS.primaryLight,
    cursor: 'not-allowed',
    boxShadow: 'none'
  },
  error: {
    margin: '1.5rem 0',
    padding: '1.5rem',
    color: BNP_COLORS.danger,
    backgroundColor: '#fee2e2',
    borderRadius: 12,
    textAlign: 'center',
    fontWeight: 600,
    border: `1px solid #fecaca`
  },
  sectionTitle: {
    color: BNP_COLORS.primary,
    fontSize: '1.8rem',
    fontWeight: 700,
    marginBottom: '2rem',
    display: 'flex',
    alignItems: 'center',
    gap: '0.75rem',
    justifyContent: 'center'
  },
  chartsGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))',
    gap: '2.5rem',
    marginBottom: '3rem'
  },
  chartCard: {
    backgroundColor: BNP_COLORS.white,
    padding: '2rem',
    borderRadius: 16,
    border: `2px solid ${BNP_COLORS.accent}`,
    boxShadow: '0 12px 40px rgba(0,0,0,0.06)'
  },
  chartTitle: {
    color: BNP_COLORS.text,
    fontSize: '1.4rem',
    fontWeight: 700,
    marginBottom: '1.5rem',
    textAlign: 'center'
  },
  summarySection: {
    background: `linear-gradient(135deg, ${BNP_COLORS.secondary} 0%, ${BNP_COLORS.white} 100%)`,
    padding: '2.5rem',
    borderRadius: 16,
    marginBottom: '2rem',
    border: `2px solid ${BNP_COLORS.accent}`,
    boxShadow: '0 12px 40px rgba(0,168,89,0.08)'
  },
  summaryGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
    gap: '1.5rem',
    marginBottom: '2rem'
  },
  summaryCard: {
    backgroundColor: BNP_COLORS.white,
    padding: '1.5rem',
    borderRadius: 12,
    border: `1px solid ${BNP_COLORS.accent}`,
    boxShadow: '0 4px 16px rgba(0,0,0,0.04)'
  },
  summaryLabel: {
    color: BNP_COLORS.textLight,
    fontSize: '0.9rem',
    fontWeight: 500,
    marginBottom: '0.5rem'
  },
  summaryValue: {
    color: BNP_COLORS.text,
    fontSize: '1.2rem',
    fontWeight: 700
  },
  diversificationSection: {
    backgroundColor: BNP_COLORS.white,
    padding: '2rem',
    borderRadius: 12,
    border: `1px solid ${BNP_COLORS.accent}`,
    boxShadow: '0 4px 16px rgba(0,0,0,0.04)'
  },
  diversificationTitle: {
    color: BNP_COLORS.primary,
    fontSize: '1.3rem',
    fontWeight: 700,
    marginBottom: '1rem'
  },
  diversificationList: {
    listStyle: 'none',
    padding: 0,
    margin: 0
  },
  diversificationItem: {
    padding: '1rem',
    marginBottom: '0.5rem',
    backgroundColor: BNP_COLORS.secondary,
    borderRadius: 8,
    borderLeft: `4px solid ${BNP_COLORS.primary}`
  },
  diversificationSector: {
    color: BNP_COLORS.primary,
    fontWeight: 700,
    marginBottom: '0.3rem'
  },
  diversificationText: {
    color: BNP_COLORS.text,
    lineHeight: 1.5
  }
};

function PortfolioAnalysis() {
  const [clients, setClients] = useState([]);
  const [selectedClientId, setSelectedClientId] = useState("");
  const [portfolioData, setPortfolioData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    const clientList = [
      "C101", "C102", "C103", "C104", "C105",
      "C106", "C107", "C108", "C109", "C110"
    ];
    setClients(clientList);
    setSelectedClientId(clientList[0] || "");
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!selectedClientId) return;
    setLoading(true);
    setError(null);
    setPortfolioData(null);

    try {
      const response = await fetch(
        `http://localhost:5000/api/portfolio/analysis?clientId=${selectedClientId}`
      );
      if (!response.ok) throw new Error("Error fetching portfolio analysis");
      const data = await response.json();
      setPortfolioData(data);
    } catch (err) {
      setError(err.message || "Error fetching portfolio");
    }
    setLoading(false);
  };

  const pieData =
    portfolioData?.portfolioAnalysis?.sectorDiversification
      ? Object.entries(portfolioData.portfolioAnalysis.sectorDiversification).map(
          ([name, value]) => ({ name, value })
        )
      : [];

  const barData =
    portfolioData?.portfolioAnalysis?.performance
      ? [
          { year: "1 Year", value: portfolioData.portfolioAnalysis.performance.oneYearReturn },
          { year: "3 Years", value: portfolioData.portfolioAnalysis.performance.threeYearReturn },
          { year: "5 Years", value: portfolioData.portfolioAnalysis.performance.fiveYearReturn },
        ]
      : [];

  const riskData = portfolioData?.portfolioAnalysis?.riskLevel
    ? [
        { name: 'Low Risk', value: portfolioData.portfolioAnalysis.riskLevel === 'Low' ? 100 : 0, fill: BNP_COLORS.success },
        { name: 'Medium Risk', value: portfolioData.portfolioAnalysis.riskLevel === 'Medium' ? 100 : 0, fill: BNP_COLORS.warning },
        { name: 'High Risk', value: portfolioData.portfolioAnalysis.riskLevel === 'High' ? 100 : 0, fill: BNP_COLORS.danger }
      ].filter(item => item.value > 0)
    : [];

  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <h2 style={styles.title}>Portfolio Analytics Platform</h2>
        <p style={styles.subtitle}>Professional Investment Portfolio Analysis & Insights</p>
      </div>

      <div style={styles.formSection}>
        <div onSubmit={handleSubmit}>
          <div style={styles.formGrid}>
            <div style={styles.selectWrapper}>
              <label style={styles.selectLabel}>Select Client Portfolio</label>
              <select
                id="clientId"
                value={selectedClientId}
                onChange={(e) => setSelectedClientId(e.target.value)}
                style={styles.select}
              >
                {clients.map((id) => (
                  <option key={id} value={id}>
                    {id}
                  </option>
                ))}
              </select>
            </div>
            <button
              type="button"
              onClick={handleSubmit}
              style={{
                ...styles.button,
                ...(loading ? styles.buttonDisabled : {})
              }}
              disabled={loading}
            >
              <IconActivity size={20} />
              {loading ? "Analyzing..." : "Analyze Portfolio"}
            </button>
          </div>
        </div>
      </div>

      {error && <div style={styles.error}>{error}</div>}

      {portfolioData && (
        <>
          <h3 style={styles.sectionTitle}>
            <IconPieChart />
            Portfolio Performance Dashboard
          </h3>

          <div style={styles.chartsGrid}>
            <div style={styles.chartCard}>
              <h4 style={styles.chartTitle}>Sector Diversification</h4>
              <ResponsiveContainer width="100%" height={320}>
                <PieChart>
                  <Pie
                    data={pieData}
                    dataKey="value"
                    nameKey="name"
                    cx="50%"
                    cy="50%"
                    outerRadius={100}
                    label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(1)}%`}
                    labelLine={false}
                  >
                    {pieData.map((entry, index) => (
                      <Cell
                        key={`cell-${index}`}
                        fill={COLORS[index % COLORS.length]}
                      />
                    ))}
                  </Pie>
                  <Tooltip 
                    contentStyle={{
                      backgroundColor: BNP_COLORS.white,
                      border: `2px solid ${BNP_COLORS.accent}`,
                      borderRadius: 8
                    }}
                  />
                </PieChart>
              </ResponsiveContainer>
            </div>

            <div style={styles.chartCard}>
              <h4 style={styles.chartTitle}>Historical Returns Performance</h4>
              <ResponsiveContainer width="100%" height={320}>
                <BarChart
                  data={barData}
                  margin={{ top: 20, right: 30, left: 20, bottom: 5 }}
                >
                  <CartesianGrid strokeDasharray="3 3" stroke={BNP_COLORS.accent} />
                  <XAxis dataKey="year" stroke={BNP_COLORS.text} />
                  <YAxis stroke={BNP_COLORS.text} />
                  <Tooltip 
                    contentStyle={{
                      backgroundColor: BNP_COLORS.white,
                      border: `2px solid ${BNP_COLORS.accent}`,
                      borderRadius: 8
                    }}
                  />
                  <Bar dataKey="value" fill={BNP_COLORS.primary} radius={[6, 6, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>

            <div style={styles.chartCard}>
              <h4 style={styles.chartTitle}>Risk Assessment</h4>
              <ResponsiveContainer width="100%" height={320}>
                <PieChart>
                  <Pie
                    data={riskData}
                    cx="50%"
                    cy="50%"
                    outerRadius={100}
                    dataKey="value"
                    label={({ name }) => name}
                  >
                    {riskData.map((entry, index) => (
                      <Cell key={`risk-${index}`} fill={entry.fill} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div style={styles.summarySection}>
            <h3 style={styles.sectionTitle}>
              <IconTrendingUp />
              Portfolio Summary & Analysis
            </h3>

            <div style={styles.summaryGrid}>
              <div style={styles.summaryCard}>
                <div style={styles.summaryLabel}>Total Portfolio Value</div>
                <div style={styles.summaryValue}>
                  {portfolioData.portfolioAnalysis.totalValue.toLocaleString(
                    "en-IN",
                    { style: "currency", currency: "INR" }
                  )}
                </div>
              </div>

              <div style={styles.summaryCard}>
                <div style={styles.summaryLabel}>Risk Level</div>
                <div style={styles.summaryValue}>{portfolioData.portfolioAnalysis.riskLevel}</div>
              </div>

              <div style={styles.summaryCard}>
                <div style={styles.summaryLabel}>Trader Type</div>
                <div style={styles.summaryValue}>{portfolioData.traderType}</div>
              </div>

              <div style={styles.summaryCard}>
                <div style={styles.summaryLabel}>Overlap Score</div>
                <div style={styles.summaryValue}>{portfolioData.overlapScore}</div>
              </div>

              <div style={styles.summaryCard}>
                <div style={styles.summaryLabel}>Diversification Score</div>
                <div style={styles.summaryValue}>{portfolioData.diversificationScore}</div>
              </div>
            </div>

            <div style={styles.summaryCard}>
              <div style={styles.summaryLabel}>Executive Summary</div>
              <div style={{
                ...styles.summaryValue,
                fontSize: '1.1rem',
                fontWeight: 500,
                lineHeight: 1.6,
                marginTop: '0.5rem'
              }}>
                {portfolioData.summary}
              </div>
            </div>

            <div style={styles.diversificationSection}>
              <h4 style={styles.diversificationTitle}>Strategic Diversification Recommendations</h4>
              <ul style={styles.diversificationList}>
                {portfolioData.possibleDiversification.map(
                  ({ sector, recommendation }) => (
                    <li key={sector} style={styles.diversificationItem}>
                      <div style={styles.diversificationSector}>{sector}</div>
                      <div style={styles.diversificationText}>{recommendation}</div>
                    </li>
                  )
                )}
              </ul>
            </div>
          </div>
        </>
      )}
    </div>
  );
}

export default PortfolioAnalysis;