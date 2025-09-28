import React, { useState } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, LineChart, Line, RadialBarChart, RadialBar, Legend } from 'recharts';

const IconTrendingUp = () => (
  <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="22,7 13.5,15.5 8.5,10.5 2,17"></polyline>
    <polyline points="16,7 22,7 22,13"></polyline>
  </svg>
);

const IconActivity = ({ size = 20 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="22,12 18,12 15,21 9,3 6,12 2,12"></polyline>
  </svg>
);

const IconBarChart = () => (
  <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <line x1="12" y1="20" x2="12" y2="10"></line>
    <line x1="18" y1="20" x2="18" y2="4"></line>
    <line x1="6" y1="20" x2="6" y2="16"></line>
  </svg>
);

const IconTarget = () => (
  <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="10"></circle>
    <circle cx="12" cy="12" r="6"></circle>
    <circle cx="12" cy="12" r="2"></circle>
  </svg>
);

const IconAward = () => (
  <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="8" r="7"></circle>
    <polyline points="8.21,13.89 7,23 12,20 17,23 15.79,13.88"></polyline>
  </svg>
);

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
  danger: '#dc2626',
  lightGray: '#f3f4f6'
};

const styles = {
  evaluator: {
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
    flexWrap: 'wrap'
  },
  selectWrapper: {
    flex: 1,
    minWidth: 250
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
    minWidth: 180,
    justifyContent: 'center',
    boxShadow: '0 4px 16px rgba(0,168,89,0.3)',
    transform: 'translateY(0)',
    whiteSpace: 'nowrap'
  },
  buttonHover: {
    backgroundColor: BNP_COLORS.primaryDark,
    transform: 'translateY(-2px)',
    boxShadow: '0 6px 20px rgba(0,168,89,0.4)'
  },
  buttonDisabled: {
    backgroundColor: BNP_COLORS.primaryLight,
    cursor: 'not-allowed',
    transform: 'none',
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
  results: {
    marginTop: 30
  },
  summarySection: {
    background: `linear-gradient(135deg, ${BNP_COLORS.secondary} 0%, ${BNP_COLORS.white} 100%)`,
    padding: '2.5rem',
    borderRadius: 16,
    marginBottom: '3rem',
    border: `2px solid ${BNP_COLORS.accent}`,
    boxShadow: '0 12px 40px rgba(0,168,89,0.08)'
  },
  sectionTitle: {
    color: BNP_COLORS.primary,
    fontSize: '1.8rem',
    fontWeight: 700,
    marginBottom: '1.5rem',
    display: 'flex',
    alignItems: 'center',
    gap: '0.75rem'
  },
  summaryText: {
    fontSize: '1.2rem',
    lineHeight: 1.7,
    color: BNP_COLORS.text,
    backgroundColor: BNP_COLORS.white,
    padding: '1.5rem',
    borderRadius: 12,
    border: `1px solid ${BNP_COLORS.accent}`,
    boxShadow: '0 4px 16px rgba(0,0,0,0.04)'
  },
  metricsGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
    gap: '2rem',
    marginBottom: '3rem'
  },
  metricCard: {
    backgroundColor: BNP_COLORS.white,
    padding: '2rem',
    borderRadius: 16,
    border: `2px solid ${BNP_COLORS.accent}`,
    boxShadow: '0 8px 32px rgba(0,0,0,0.06)',
    transition: 'transform 0.2s ease, shadow 0.2s ease'
  },
  metricTitle: {
    color: BNP_COLORS.primary,
    fontSize: '1.3rem',
    fontWeight: 700,
    marginBottom: '1.5rem',
    textAlign: 'center'
  },
  chartsGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(450px, 1fr))',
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
  feedbackSection: {
    backgroundColor: BNP_COLORS.secondary,
    padding: '2.5rem',
    borderRadius: 16,
    border: `2px solid ${BNP_COLORS.accent}`,
    boxShadow: '0 12px 40px rgba(0,168,89,0.08)'
  },
  feedbackGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
    gap: '1.5rem'
  },
  feedbackCard: {
    backgroundColor: BNP_COLORS.white,
    padding: '1.5rem',
    borderRadius: 12,
    border: `1px solid ${BNP_COLORS.accent}`,
    boxShadow: '0 4px 16px rgba(0,0,0,0.04)',
    borderLeft: `4px solid ${BNP_COLORS.primary}`
  },
  feedbackTitle: {
    color: BNP_COLORS.primary,
    fontWeight: 700,
    marginBottom: '0.5rem'
  },
  feedbackText: {
    color: BNP_COLORS.text,
    lineHeight: 1.6
  }
};

const ProfessionalGauge = ({ label, value, good, bad, unit = '', higherIsBetter = false }) => {
  const numValue = parseFloat(value) || 0;
  let percentage = 0;
  let color = BNP_COLORS.primary;
  
  if (higherIsBetter) {
    percentage = Math.min(Math.max((numValue / (good * 1.2)) * 100, 0), 100);
    if (numValue >= good) color = BNP_COLORS.success;
    else if (numValue <= bad) color = BNP_COLORS.danger;
    else color = BNP_COLORS.warning;
  } else {
    percentage = Math.min(Math.max(((bad * 1.5 - numValue) / (bad * 1.5)) * 100, 0), 100);
    if (numValue <= good) color = BNP_COLORS.success;
    else if (numValue >= bad) color = BNP_COLORS.danger;
    else color = BNP_COLORS.warning;
  }

  const data = [{ value: percentage, fill: color }];

  return (
    <div style={styles.metricCard}>
      <div style={styles.metricTitle}>{label}</div>
      <div style={{ position: 'relative', height: 200 }}>
        <ResponsiveContainer width="100%" height={200}>
          <RadialBarChart cx="50%" cy="50%" innerRadius="60%" outerRadius="90%" data={data}>
            <RadialBar dataKey="value" cornerRadius={10} />
          </RadialBarChart>
        </ResponsiveContainer>
        <div style={{
          position: 'absolute',
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          textAlign: 'center',
          fontSize: '1.5rem',
          fontWeight: 'bold',
          color: color
        }}>
          {numValue.toFixed(1)}{unit}
        </div>
      </div>
    </div>
  );
};

const StockEvaluator = () => {
  const generateOptions = () => {
    const options = [];
    for (let i = 1; i <= 101; i++) {
      const numStr = i.toString().padStart(3, '0');
      options.push(`STK${numStr}`);
    }
    return options;
  };

  const [stockSymbol, setStockSymbol] = useState('STK001');
  const [results, setResults] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  const handleChange = (e) => setStockSymbol(e.target.value);

  const handleSubmit = (e) => {
    if (e) e.preventDefault();
    setIsLoading(true);
    setError('');
    setResults(null);
    
    const fetchStockData = async () => {
      try {
        const response = await fetch('http://localhost:5000/api/stock?stockSymbol=' + encodeURIComponent(stockSymbol.trim().toUpperCase()));
        if (!response.ok) throw new Error('Stock not found');
        const stockData = await response.json();
        const evalResponse = await fetch('http://localhost:5000/api/stock/evaluate', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ stockSymbol: stockSymbol.trim().toUpperCase(), parameters: stockData.parameters }),
        });
        if (!evalResponse.ok) throw new Error('Failed to evaluate stock');
        const evaluation = await evalResponse.json();
        setResults(evaluation);
      } catch (err) {
        setError(err.message);
      } finally {
        setIsLoading(false);
      }
    };
    
    fetchStockData();
  };

  // Generate chart data from results
  const getMetricsComparisonData = () => {
    if (!results) return [];
    return [
      { name: 'P/E Ratio', value: results.parameters.priceEarningsRatio, benchmark: 20, fill: BNP_COLORS.primary },
      { name: 'Debt/Equity', value: results.parameters.debtToEquityRatio, benchmark: 1.5, fill: BNP_COLORS.success },
      { name: 'ROE %', value: results.parameters.returnOnEquity * 100, benchmark: 15, fill: BNP_COLORS.warning }
    ];
  };

  const getFinancialHealthData = () => {
    if (!results) return [];
    const pe = results.parameters.priceEarningsRatio;
    const de = results.parameters.debtToEquityRatio;
    const roe = results.parameters.returnOnEquity * 100;
    
    return [
      { name: 'Excellent', value: pe <= 15 ? 25 : 0, fill: BNP_COLORS.success },
      { name: 'Good', value: pe > 15 && pe <= 25 ? 25 : 0, fill: BNP_COLORS.primary },
      { name: 'Fair', value: pe > 25 && pe <= 35 ? 25 : 0, fill: BNP_COLORS.warning },
      { name: 'Poor', value: pe > 35 ? 25 : 0, fill: BNP_COLORS.danger }
    ];
  };

  const getRiskProfileData = () => {
    if (!results) return [];
    return [
      { name: 'Low Risk', value: 30, fill: BNP_COLORS.success },
      { name: 'Medium Risk', value: 45, fill: BNP_COLORS.warning },
      { name: 'High Risk', value: 25, fill: BNP_COLORS.danger }
    ];
  };

  return (
    <div style={styles.evaluator}>
      <div style={styles.header}>
        <h2 style={styles.title}>Professional Stock Analyzer</h2>
        <p style={styles.subtitle}>Advanced Financial Analysis & Investment Insights</p>
      </div>

      <div style={styles.formSection}>
        <div onSubmit={handleSubmit}>
          <div style={styles.formGrid}>
            <div style={styles.selectWrapper}>
              <label style={styles.selectLabel}>Select Stock Symbol</label>
              <select
                style={styles.select}
                name="stockSymbol"
                value={stockSymbol}
                onChange={handleChange}
                required
              >
                {generateOptions().map((opt) => (
                  <option key={opt} value={opt}>{opt}</option>
                ))}
              </select>
            </div>
            <button
              type="button"
              onClick={handleSubmit}
              disabled={isLoading}
              style={{
                ...styles.button,
                ...(isLoading ? styles.buttonDisabled : {})
              }}
            >
              <IconActivity size={20} />
              {isLoading ? 'Analyzing...' : 'Analyze Stock'}
            </button>
          </div>
        </div>
      </div>

      {error && <div style={styles.error}>{error}</div>}

      {results && (
        <div style={styles.results}>
          <div style={styles.summarySection}>
            <h3 style={styles.sectionTitle}>
              <IconTrendingUp />
              Analysis Summary for {results.stockSymbol}
            </h3>
            <div style={styles.summaryText}>{results.summary}</div>
          </div>

          <h3 style={styles.sectionTitle}>
            <IconTarget />
            Key Performance Metrics
          </h3>
          <div style={styles.metricsGrid}>
            <ProfessionalGauge
              label="P/E Ratio"
              value={results.parameters.priceEarningsRatio}
              good={15}
              bad={30}
            />
            <ProfessionalGauge
              label="Debt-to-Equity"
              value={results.parameters.debtToEquityRatio}
              good={1.0}
              bad={2.0}
            />
            <ProfessionalGauge
              label="Return on Equity"
              value={results.parameters.returnOnEquity * 100}
              unit="%"
              good={20}
              bad={10}
              higherIsBetter={true}
            />
          </div>

          <h3 style={styles.sectionTitle}>
            <IconBarChart />
            Advanced Analytics Dashboard
          </h3>
          <div style={styles.chartsGrid}>
            <div style={styles.chartCard}>
              <h4 style={styles.chartTitle}>Investment Risk Profile</h4>
              <ResponsiveContainer width="100%" height={300}>
                <PieChart>
                  <Pie
                    data={getRiskProfileData()}
                    cx="50%"
                    cy="50%"
                    outerRadius={100}
                    dataKey="value"
                    label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
                  >
                    {getRiskProfileData().map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.fill} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div style={styles.feedbackSection}>
            <h3 style={styles.sectionTitle}>
              <IconAward />
              Detailed Investment Analysis
            </h3>
            <div style={styles.feedbackGrid}>
              {results.feedback && typeof results.feedback === 'object'
                ? Object.entries(results.feedback).map(([key, value]) => (
                    <div key={key} style={styles.feedbackCard}>
                      <div style={styles.feedbackTitle}>{key}</div>
                      <div style={styles.feedbackText}>{value}</div>
                    </div>
                  ))
                : <div style={styles.feedbackCard}>
                    <div style={styles.feedbackText}>{results.feedback}</div>
                  </div>
              }
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default StockEvaluator;