const { GoogleGenerativeAI } = require("@google/generative-ai");

// 🔑 Gemini API Key (replace if needed)
const genAI = new GoogleGenerativeAI("AIzaSyAG7DziJwd3U7igBYPC19U9X3gCg_KloUU");

// ⚙️ Evaluate Stock Data and Generate AI Summary
const evaluateStockData = async (params) => {
  console.log("Received params:", params);
  const feedback = {};

  // Parse parameters safely
  const peRatio = Number(params.priceEarningsRatio);
  const eps = Number(params.earningsPerShare);
  const dividendYield = Number(params.dividendYield);
  const marketCap = Number(params.marketCap);
  const deRatio = Number(params.debtToEquityRatio);
  const roe = Number(params.returnOnEquity);
  const roa = Number(params.returnOnAssets);
  const currentRatio = Number(params.currentRatio);
  const quickRatio = Number(params.quickRatio);
  const bookValuePerShare = Number(params.bookValuePerShare);

  // ---------------- Rule-based Feedback ---------------- //
  if (!isNaN(peRatio)) {
    if (peRatio < 15)
      feedback.priceEarningsRatio = `The P/E ratio of ${peRatio} suggests the stock is cheap relative to earnings.`;
    else if (peRatio <= 30)
      feedback.priceEarningsRatio = `The P/E ratio of ${peRatio} is fairly typical.`;
    else
      feedback.priceEarningsRatio = `The P/E ratio of ${peRatio} indicates the stock is relatively expensive compared to its earnings.`;
  } else feedback.priceEarningsRatio = "P/E ratio data is unavailable or invalid.";

  if (!isNaN(eps)) {
    if (eps < 1)
      feedback.earningsPerShare = `The EPS of ${eps} is low; profitability may be a concern.`;
    else if (eps < 5)
      feedback.earningsPerShare = `The EPS of ${eps} shows modest profitability.`;
    else
      feedback.earningsPerShare = `The EPS of ${eps} is a strong indicator of the company's profitability.`;
  } else feedback.earningsPerShare = "EPS data is unavailable or invalid.";

  if (!isNaN(dividendYield)) {
    if (dividendYield < 1)
      feedback.dividendYield = `The dividend yield of ${dividendYield}% is lower than the market average.`;
    else if (dividendYield <= 3)
      feedback.dividendYield = `The dividend yield of ${dividendYield}% is around the market norm.`;
    else
      feedback.dividendYield = `The dividend yield of ${dividendYield}% is attractive for income-focused investors.`;
  } else feedback.dividendYield = "Dividend yield data is unavailable or invalid.";

  const trillion = 1_000_000_000_000;
  if (!isNaN(marketCap)) {
    const marketCapInTrillions = (marketCap / trillion).toFixed(2);
    if (marketCap >= 500 * trillion)
      feedback.marketCap = `The market cap of $${marketCapInTrillions} trillion makes it one of the world's giants.`;
    else if (marketCap >= 100 * trillion)
      feedback.marketCap = `The market cap of $${marketCapInTrillions} trillion indicates a very large, stable company.`;
    else
      feedback.marketCap = `The market capitalization of $${marketCapInTrillions} trillion indicates a sizable player.`;
  } else feedback.marketCap = "Market capitalization data is unavailable or invalid.";

  if (!isNaN(deRatio)) {
    if (deRatio < 0.5)
      feedback.debtToEquityRatio = `The debt-to-equity ratio of ${deRatio} suggests very little leverage.`;
    else if (deRatio <= 1.5)
      feedback.debtToEquityRatio = `The debt-to-equity ratio of ${deRatio} suggests a moderate level of leverage.`;
    else
      feedback.debtToEquityRatio = `The debt-to-equity ratio of ${deRatio} indicates high leverage; watch for risk.`;
  } else feedback.debtToEquityRatio = "Debt-to-equity ratio data is unavailable or invalid.";

  if (!isNaN(roe)) {
    const roePct = (roe * 100).toFixed(1);
    if (roePct < 8)
      feedback.returnOnEquity = `The ROE of ${roePct}% is below average.`;
    else if (roePct <= 15)
      feedback.returnOnEquity = `The ROE of ${roePct}% is healthy.`;
    else
      feedback.returnOnEquity = `The ROE of ${roePct}% is very strong, showing efficient profit generation.`;
  } else feedback.returnOnEquity = "Return on equity data is unavailable or invalid.";

  if (!isNaN(roa)) {
    const roaPct = (roa * 100).toFixed(1);
    if (roaPct < 5)
      feedback.returnOnAssets = `The ROA of ${roaPct}% is modest.`;
    else if (roaPct <= 10)
      feedback.returnOnAssets = `The ROA of ${roaPct}% indicates efficient asset utilization.`;
    else
      feedback.returnOnAssets = `The ROA of ${roaPct}% is excellent, showing superb asset productivity.`;
  } else feedback.returnOnAssets = "Return on assets data is unavailable or invalid.";

  if (!isNaN(currentRatio)) {
    if (currentRatio < 1)
      feedback.currentRatio = `The current ratio of ${currentRatio} signals potential short-term liquidity issues.`;
    else if (currentRatio <= 2)
      feedback.currentRatio = `The current ratio of ${currentRatio} suggests the company has a good short-term liquidity position.`;
    else
      feedback.currentRatio = `The current ratio of ${currentRatio} indicates a very comfortable liquidity cushion.`;
  } else feedback.currentRatio = "Current ratio data is unavailable or invalid.";

  if (!isNaN(quickRatio)) {
    if (quickRatio < 1)
      feedback.quickRatio = `The quick ratio of ${quickRatio} may be insufficient for immediate obligations.`;
    else if (quickRatio <= 2)
      feedback.quickRatio = `The quick ratio of ${quickRatio} indicates a strong ability to meet short-term obligations.`;
    else
      feedback.quickRatio = `The quick ratio of ${quickRatio} shows an exceptionally strong liquidity position.`;
  } else feedback.quickRatio = "Quick ratio data is unavailable or invalid.";

  if (!isNaN(bookValuePerShare)) {
    feedback.bookValuePerShare = `The book value per share of ${bookValuePerShare} represents the company's net asset value per share.`;
  } else feedback.bookValuePerShare = "Book value per share data is unavailable or invalid.";

  // 🧾 Rule-based Summary
  const summary_parts = [
    feedback.returnOnEquity,
    feedback.priceEarningsRatio,
    feedback.debtToEquityRatio,
    feedback.currentRatio,
  ].filter(Boolean);
  const summary = summary_parts.join(" ");

  // ---------------- AI Summary Generation ---------------- //
  let aiSummary = summary; // default fallback

  try {
    const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });

    const prompt = `
Act as a financial analyst. Based on the following stock metrics and feedback, write a **2-3 sentence AI summary** describing this stock’s financial health, valuation, profitability, and overall investment appeal.

Metrics:
- P/E Ratio: ${peRatio}
- EPS: ${eps}
- Dividend Yield: ${dividendYield}%
- Market Cap: ${marketCap}
- Debt-to-Equity Ratio: ${deRatio}
- ROE: ${roe}
- ROA: ${roa}
- Current Ratio: ${currentRatio}
- Quick Ratio: ${quickRatio}
- Book Value per Share: ${bookValuePerShare}

Feedback:
${Object.values(feedback).join("\n")}

Keep the tone professional, concise, and investment-focused.
    `;

    const result = await model.generateContent(prompt);
    aiSummary = result.response.text().trim();
  } catch (error) {
    console.error("Error generating AI summary:", error);
  }

  return { feedback, summary, aiSummary };
};

module.exports = { evaluateStockData };
