import React from 'react';

const MetricGauge = ({ label, value, good, bad, unit = '', higherIsBetter = false }) => {
  const numValue = parseFloat(value) || 0;
  const percentage = Math.min(Math.max((numValue - bad) / (good - bad) * 100, 0), 100);

  let color = '#f87171'; // red
  if ((higherIsBetter && numValue >= good) || (!higherIsBetter && numValue <= good)) color = '#00a859'; // green
  else if ((higherIsBetter && numValue > bad) || (!higherIsBetter && numValue < bad)) color = '#facc15'; // yellow

  const circleStyle = {
    width: 100,
    height: 100,
    borderRadius: '50%',
    background: `conic-gradient(${color} ${percentage * 3.6}deg, #d9f0e1 0deg)`,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontWeight: 600,
    color: '#064420',
    fontSize: '16px',
    margin: '0 auto'
  };

  return (
    <div style={{ textAlign: 'center' }}>
      <div style={circleStyle}>{numValue.toFixed(1)}{unit}</div>
      <div style={{ marginTop: 8, fontWeight: 600, color: '#064420' }}>{label}</div>
    </div>
  );
};

export default MetricGauge;
