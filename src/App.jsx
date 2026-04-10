import { useState, useEffect, useCallback, useRef, useMemo } from 'react';
import {
  PieChart, Pie, Cell, AreaChart, Area, BarChart, Bar, LineChart, Line,
  RadialBarChart, RadialBar, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, Legend
} from 'recharts';
import {
  LayoutDashboard, Receipt, BarChart3, Bot, AlertTriangle, Upload,
  Search, Download, TrendingUp, TrendingDown, DollarSign, Wallet,
  PiggyBank, Percent, ChevronRight, Send, Sparkles, Shield,
  FileText, X, Check, Filter, RefreshCw, Zap, Eye, ArrowUpRight
} from 'lucide-react';

// ═══════════════════════════════════════════
// COLOR PALETTE
// ═══════════════════════════════════════════
const COLORS = {
  indigo: '#6366f1', violet: '#8b5cf6', emerald: '#10b981', amber: '#f59e0b',
  rose: '#ef4444', cyan: '#06b6d4', sky: '#0ea5e9', pink: '#ec4899',
  lime: '#84cc16', teal: '#14b8a6', orange: '#f97316'
};

const CATEGORY_COLORS = {
  'Food & Dining': COLORS.amber, 'Transport': COLORS.sky,
  'Shopping': COLORS.pink, 'Entertainment': COLORS.violet,
  'Healthcare': COLORS.emerald, 'Utilities': COLORS.cyan,
  'Rent/Housing': COLORS.indigo, 'Travel': COLORS.orange,
  'Subscriptions': COLORS.teal, 'Income': '#22c55e',
  'Other': '#64748b'
};

const ALL_CATEGORIES = Object.keys(CATEGORY_COLORS);

// ═══════════════════════════════════════════
// DEMO TRANSACTIONS (60+ rows, 6 months)
// ═══════════════════════════════════════════
function generateDemoTransactions() {
  const txns = [
    { date: '2025-10-02', desc: 'Monthly Rent Payment', amount: -1800, category: 'Rent/Housing' },
    { date: '2025-10-03', desc: 'Whole Foods Market', amount: -87.32, category: 'Food & Dining' },
    { date: '2025-10-04', desc: 'Uber Ride to Airport', amount: -34.50, category: 'Transport' },
    { date: '2025-10-05', desc: 'Netflix Subscription', amount: -15.99, category: 'Subscriptions' },
    { date: '2025-10-06', desc: 'Salary Deposit - TechCorp', amount: 5200, category: 'Income' },
    { date: '2025-10-07', desc: 'Amazon - Wireless Headphones', amount: -149.99, category: 'Shopping' },
    { date: '2025-10-09', desc: 'Electric Bill - ConEdison', amount: -112.40, category: 'Utilities' },
    { date: '2025-10-11', desc: 'Chipotle Mexican Grill', amount: -12.85, category: 'Food & Dining' },
    { date: '2025-10-13', desc: 'Movie Theater - AMC', amount: -24.00, category: 'Entertainment' },
    { date: '2025-10-15', desc: 'CVS Pharmacy', amount: -45.60, category: 'Healthcare' },
    { date: '2025-10-18', desc: 'Freelance Payment - Design', amount: 800, category: 'Income' },
    { date: '2025-10-20', desc: 'Trader Joe\'s', amount: -62.15, category: 'Food & Dining' },
    { date: '2025-10-22', desc: 'Spotify Premium', amount: -9.99, category: 'Subscriptions' },
    { date: '2025-10-25', desc: 'Gas Station - Shell', amount: -48.00, category: 'Transport' },
    { date: '2025-10-28', desc: 'Target - Home Decor', amount: -95.30, category: 'Shopping' },
    { date: '2025-11-01', desc: 'Monthly Rent Payment', amount: -1800, category: 'Rent/Housing' },
    { date: '2025-11-02', desc: 'Costco Wholesale', amount: -215.80, category: 'Food & Dining' },
    { date: '2025-11-04', desc: 'Lyft Ride', amount: -22.30, category: 'Transport' },
    { date: '2025-11-05', desc: 'Salary Deposit - TechCorp', amount: 5200, category: 'Income' },
    { date: '2025-11-07', desc: 'Disney+ Annual', amount: -79.99, category: 'Subscriptions' },
    { date: '2025-11-09', desc: 'Dentist - Dr. Smith', amount: -250.00, category: 'Healthcare' },
    { date: '2025-11-11', desc: 'Starbucks Coffee', amount: -6.45, category: 'Food & Dining' },
    { date: '2025-11-13', desc: 'Concert Tickets - LiveNation', amount: -180.00, category: 'Entertainment' },
    { date: '2025-11-15', desc: 'Water Bill', amount: -45.20, category: 'Utilities' },
    { date: '2025-11-18', desc: 'Nike Running Shoes', amount: -129.99, category: 'Shopping' },
    { date: '2025-11-20', desc: 'Uber Eats Delivery', amount: -38.70, category: 'Food & Dining' },
    { date: '2025-11-22', desc: 'Freelance Payment - Logo', amount: 450, category: 'Income' },
    { date: '2025-11-25', desc: 'Internet Bill - Spectrum', amount: -69.99, category: 'Utilities' },
    { date: '2025-12-01', desc: 'Monthly Rent Payment', amount: -1800, category: 'Rent/Housing' },
    { date: '2025-12-03', desc: 'Whole Foods Market', amount: -134.50, category: 'Food & Dining' },
    { date: '2025-12-04', desc: 'Flight to Miami - Delta', amount: -385.00, category: 'Travel' },
    { date: '2025-12-05', desc: 'Salary Deposit - TechCorp', amount: 5200, category: 'Income' },
    { date: '2025-12-06', desc: 'Hotel - Marriott Miami', amount: -420.00, category: 'Travel' },
    { date: '2025-12-08', desc: 'Apple iCloud Storage', amount: -2.99, category: 'Subscriptions' },
    { date: '2025-12-10', desc: 'Sephora Beauty Products', amount: -78.50, category: 'Shopping' },
    { date: '2025-12-12', desc: 'Gym Membership - Equinox', amount: -185.00, category: 'Healthcare' },
    { date: '2025-12-14', desc: 'Steam Game Purchase', amount: -59.99, category: 'Entertainment' },
    { date: '2025-12-16', desc: 'Electric Bill', amount: -135.80, category: 'Utilities' },
    { date: '2025-12-18', desc: 'Year-end Bonus - TechCorp', amount: 2500, category: 'Income' },
    { date: '2025-12-20', desc: 'Christmas Gifts - Nordstrom', amount: -340.00, category: 'Shopping' },
    { date: '2025-12-22', desc: 'Trader Joe\'s Holiday', amount: -92.30, category: 'Food & Dining' },
    { date: '2025-12-28', desc: 'Uber rides (multiple)', amount: -56.80, category: 'Transport' },
    { date: '2026-01-01', desc: 'Monthly Rent Payment', amount: -1800, category: 'Rent/Housing' },
    { date: '2026-01-03', desc: 'Grocery Outlet', amount: -73.20, category: 'Food & Dining' },
    { date: '2026-01-05', desc: 'Salary Deposit - TechCorp', amount: 5400, category: 'Income' },
    { date: '2026-01-07', desc: 'Car Insurance Premium', amount: -156.00, category: 'Transport' },
    { date: '2026-01-09', desc: 'Netflix + Hulu Bundle', amount: -22.98, category: 'Subscriptions' },
    { date: '2026-01-12', desc: 'Urgent Care Visit', amount: -175.00, category: 'Healthcare' },
    { date: '2026-01-15', desc: 'Zara New Collection', amount: -210.45, category: 'Shopping' },
    { date: '2026-01-18', desc: 'Escape Room Experience', amount: -45.00, category: 'Entertainment' },
    { date: '2026-01-20', desc: 'Gas + Electric Bill', amount: -148.30, category: 'Utilities' },
    { date: '2026-01-22', desc: 'Freelance Payment - Web', amount: 1200, category: 'Income' },
    { date: '2026-01-25', desc: 'Instacart Delivery', amount: -98.40, category: 'Food & Dining' },
    { date: '2026-02-01', desc: 'Monthly Rent Payment', amount: -1800, category: 'Rent/Housing' },
    { date: '2026-02-03', desc: 'Panera Bread', amount: -16.80, category: 'Food & Dining' },
    { date: '2026-02-05', desc: 'Salary Deposit - TechCorp', amount: 5400, category: 'Income' },
    { date: '2026-02-07', desc: 'Uber to Conference', amount: -42.50, category: 'Transport' },
    { date: '2026-02-09', desc: 'Audible Annual', amount: -149.50, category: 'Subscriptions' },
    { date: '2026-02-12', desc: 'Eye Exam + Glasses', amount: -320.00, category: 'Healthcare' },
    { date: '2026-02-14', desc: 'Valentine Dinner - Nobu', amount: -285.00, category: 'Food & Dining' },
    { date: '2026-02-16', desc: 'Weekend Trip - Airbnb', amount: -250.00, category: 'Travel' },
    { date: '2026-02-18', desc: 'PS5 Game', amount: -69.99, category: 'Entertainment' },
    { date: '2026-02-20', desc: 'Water + Sewer Bill', amount: -52.40, category: 'Utilities' },
    { date: '2026-02-22', desc: 'ASOS Order', amount: -167.30, category: 'Shopping' },
    { date: '2026-02-25', desc: 'Lyft rides', amount: -31.20, category: 'Transport' },
    { date: '2026-03-01', desc: 'Monthly Rent Payment', amount: -1800, category: 'Rent/Housing' },
    { date: '2026-03-03', desc: 'Whole Foods', amount: -105.60, category: 'Food & Dining' },
    { date: '2026-03-05', desc: 'Salary Deposit - TechCorp', amount: 5400, category: 'Income' },
    { date: '2026-03-07', desc: 'Electric Bill', amount: -118.90, category: 'Utilities' },
    { date: '2026-03-10', desc: 'Spotify + YouTube Premium', amount: -23.98, category: 'Subscriptions' },
    { date: '2026-03-12', desc: 'Annual Physical Exam', amount: -150.00, category: 'Healthcare' },
    { date: '2026-03-15', desc: 'Apple Store - AirPods Max', amount: -549.00, category: 'Shopping' },
    { date: '2026-03-17', desc: 'Broadway Show Tickets', amount: -220.00, category: 'Entertainment' },
    { date: '2026-03-20', desc: 'Freelance Payment - App', amount: 1800, category: 'Income' },
    { date: '2026-03-22', desc: 'DoorDash Orders', amount: -55.90, category: 'Food & Dining' },
    { date: '2026-03-25', desc: 'Gas Station - BP', amount: -52.30, category: 'Transport' },
    { date: '2026-03-28', desc: 'Spring Break - Flight', amount: -310.00, category: 'Travel' },
    { date: '2026-03-30', desc: 'Hotel - Hilton', amount: -280.00, category: 'Travel' },
  ];
  return txns.map((t, i) => ({
    id: i + 1,
    date: t.date,
    description: t.desc,
    amount: t.amount,
    category: t.category,
    confidence: 0.85 + Math.random() * 0.14,
    isAnomaly: false,
    anomalyReason: ''
  }));
}

// ═══════════════════════════════════════════
// CSV PARSER
// ═══════════════════════════════════════════
function parseCSV(text) {
  const lines = text.trim().split('\n');
  if (lines.length < 2) return [];
  const headers = lines[0].split(',').map(h => h.trim().toLowerCase());
  const dateIdx = headers.findIndex(h => h.includes('date'));
  const descIdx = headers.findIndex(h => h.includes('desc') || h.includes('name') || h.includes('memo'));
  const amtIdx = headers.findIndex(h => h.includes('amount') || h.includes('amt'));
  const catIdx = headers.findIndex(h => h.includes('categ') || h.includes('cat'));

  return lines.slice(1).filter(l => l.trim()).map((line, i) => {
    const cols = line.split(',').map(c => c.trim().replace(/^"|"$/g, ''));
    return {
      id: i + 1,
      date: cols[dateIdx >= 0 ? dateIdx : 0] || '',
      description: cols[descIdx >= 0 ? descIdx : 1] || '',
      amount: parseFloat(cols[amtIdx >= 0 ? amtIdx : 2]) || 0,
      category: cols[catIdx >= 0 ? catIdx : -1] || 'Other',
      confidence: catIdx >= 0 ? 0.95 : 0.5,
      isAnomaly: false,
      anomalyReason: ''
    };
  });
}

// ═══════════════════════════════════════════
// ANOMALY DETECTION
// ═══════════════════════════════════════════
function detectAnomalies(txns) {
  const categoryAvgs = {};
  const categoryCounts = {};
  txns.filter(t => t.amount < 0).forEach(t => {
    if (!categoryAvgs[t.category]) { categoryAvgs[t.category] = 0; categoryCounts[t.category] = 0; }
    categoryAvgs[t.category] += Math.abs(t.amount);
    categoryCounts[t.category]++;
  });
  Object.keys(categoryAvgs).forEach(k => {
    categoryAvgs[k] = categoryAvgs[k] / categoryCounts[k];
  });
  return txns.map(t => {
    if (t.amount < 0 && categoryAvgs[t.category]) {
      const avg = categoryAvgs[t.category];
      const absAmt = Math.abs(t.amount);
      if (absAmt > avg * 2) {
        return {
          ...t,
          isAnomaly: true,
          anomalyReason: `$${absAmt.toFixed(2)} is ${(absAmt / avg).toFixed(1)}× the average ${t.category} spend of $${avg.toFixed(2)}`
        };
      }
    }
    return t;
  });
}

// ═══════════════════════════════════════════
// ANALYTICS HELPERS
// ═══════════════════════════════════════════
function getMonthKey(dateStr) {
  const d = new Date(dateStr);
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`;
}

function getMonthLabel(key) {
  const [y, m] = key.split('-');
  const months = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
  return `${months[parseInt(m) - 1]} ${y.slice(2)}`;
}

function computeAnalytics(txns) {
  // Category breakdown
  const categoryTotals = {};
  txns.filter(t => t.amount < 0).forEach(t => {
    categoryTotals[t.category] = (categoryTotals[t.category] || 0) + Math.abs(t.amount);
  });
  const totalSpend = Object.values(categoryTotals).reduce((s, v) => s + v, 0);
  const categoryBreakdown = Object.entries(categoryTotals)
    .sort((a, b) => b[1] - a[1])
    .map(([name, value]) => ({
      name, value: Math.round(value * 100) / 100,
      pct: totalSpend > 0 ? Math.round(value / totalSpend * 100) : 0
    }));

  // Monthly income vs expenses
  const monthlyData = {};
  txns.forEach(t => {
    const mk = getMonthKey(t.date);
    if (!monthlyData[mk]) monthlyData[mk] = { income: 0, expenses: 0 };
    if (t.amount > 0) monthlyData[mk].income += t.amount;
    else monthlyData[mk].expenses += Math.abs(t.amount);
  });
  const monthlyBars = Object.entries(monthlyData)
    .sort((a, b) => a[0].localeCompare(b[0]))
    .map(([key, val]) => ({ name: getMonthLabel(key), income: Math.round(val.income), expenses: Math.round(val.expenses) }));

  // Daily spending trend (area chart)
  const dailyMap = {};
  txns.filter(t => t.amount < 0).sort((a, b) => a.date.localeCompare(b.date)).forEach(t => {
    const d = t.date;
    dailyMap[d] = (dailyMap[d] || 0) + Math.abs(t.amount);
  });
  const dailyTrend = Object.entries(dailyMap).map(([date, amount]) => ({
    date: new Date(date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
    amount: Math.round(amount * 100) / 100
  }));

  // Running balance (line chart)
  let balance = 10000;
  const sortedTxns = [...txns].sort((a, b) => a.date.localeCompare(b.date));
  const balanceData = [];
  const seenDates = new Set();
  sortedTxns.forEach(t => {
    balance += t.amount;
    const label = new Date(t.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
    if (!seenDates.has(t.date)) {
      balanceData.push({ date: label, balance: Math.round(balance * 100) / 100 });
      seenDates.add(t.date);
    } else {
      const last = balanceData[balanceData.length - 1];
      if (last) last.balance = Math.round(balance * 100) / 100;
    }
  });

  // Budget utilization
  const budgets = {
    'Food & Dining': 600, 'Transport': 200, 'Shopping': 400,
    'Entertainment': 150, 'Healthcare': 300, 'Utilities': 200,
    'Rent/Housing': 2000, 'Subscriptions': 80, 'Travel': 500
  };
  // Use the latest month's data
  const latestMonth = Object.keys(monthlyData).sort().pop();
  const budgetData = Object.entries(budgets).map(([cat, limit]) => {
    const spent = txns.filter(t => t.amount < 0 && t.category === cat && getMonthKey(t.date) === latestMonth)
      .reduce((s, t) => s + Math.abs(t.amount), 0);
    return { name: cat, spent: Math.round(spent), limit, pct: Math.min(Math.round(spent / limit * 100), 150) };
  });

  return { categoryBreakdown, monthlyBars, dailyTrend, balanceData, budgetData, totalSpend };
}

// ═══════════════════════════════════════════
// KPI COMPUTATION
// ═══════════════════════════════════════════
function computeKPIs(txns) {
  const months = {};
  txns.forEach(t => {
    const mk = getMonthKey(t.date);
    if (!months[mk]) months[mk] = { income: 0, expenses: 0 };
    if (t.amount > 0) months[mk].income += t.amount;
    else months[mk].expenses += Math.abs(t.amount);
  });
  const sortedMonths = Object.keys(months).sort();
  const latest = sortedMonths[sortedMonths.length - 1];
  const prev = sortedMonths[sortedMonths.length - 2];
  const cur = months[latest] || { income: 0, expenses: 0 };
  const prv = months[prev] || { income: 0, expenses: 0 };

  const savings = cur.income - cur.expenses;
  const prevSavings = prv.income - prv.expenses;
  const savingsRate = cur.income > 0 ? (savings / cur.income * 100) : 0;
  const prevSavingsRate = prv.income > 0 ? ((prv.income - prv.expenses) / prv.income * 100) : 0;

  const pctChange = (cur_val, prev_val) => {
    if (prev_val === 0) return 0;
    return Math.round((cur_val - prev_val) / prev_val * 100);
  };

  return {
    totalSpent: { value: cur.expenses, change: pctChange(cur.expenses, prv.expenses) },
    totalIncome: { value: cur.income, change: pctChange(cur.income, prv.income) },
    netSavings: { value: savings, change: pctChange(savings, prevSavings) },
    savingsRate: { value: savingsRate, change: Math.round(savingsRate - prevSavingsRate) },
    currentMonth: latest ? getMonthLabel(latest) : 'N/A'
  };
}

// ═══════════════════════════════════════════
// CLAUDE API HELPER
// ═══════════════════════════════════════════
async function callClaude(apiKey, systemPrompt, userMessage, onStream) {
  const resp = await fetch('https://api.anthropic.com/v1/messages', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'x-api-key': apiKey,
      'anthropic-version': '2023-06-01',
      'anthropic-dangerous-direct-browser-access': 'true'
    },
    body: JSON.stringify({
      model: 'claude-sonnet-4-20250514',
      max_tokens: 1500,
      stream: !!onStream,
      system: systemPrompt,
      messages: [{ role: 'user', content: userMessage }]
    })
  });

  if (!resp.ok) {
    const err = await resp.json().catch(() => ({}));
    throw new Error(err.error?.message || `API error: ${resp.status}`);
  }

  if (onStream) {
    const reader = resp.body.getReader();
    const decoder = new TextDecoder();
    let fullText = '';
    let buffer = '';

    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      buffer += decoder.decode(value, { stream: true });
      const lines = buffer.split('\n');
      buffer = lines.pop() || '';

      for (const line of lines) {
        if (line.startsWith('data: ')) {
          const data = line.slice(6).trim();
          if (data === '[DONE]') break;
          try {
            const parsed = JSON.parse(data);
            if (parsed.type === 'content_block_delta' && parsed.delta?.text) {
              fullText += parsed.delta.text;
              onStream(fullText);
            }
          } catch {}
        }
      }
    }
    return fullText;
  } else {
    const data = await resp.json();
    return data.content?.[0]?.text || '';
  }
}

async function categorizeTxns(apiKey, txns) {
  const uncategorized = txns.filter(t => t.confidence < 0.7 || t.category === 'Other');
  if (uncategorized.length === 0) return txns;

  const descriptions = uncategorized.map(t => `${t.id}: ${t.description} ($${t.amount})`).join('\n');
  const systemPrompt = `You are a financial transaction categorizer. Categorize each transaction into one of these categories: Food & Dining, Transport, Shopping, Entertainment, Healthcare, Utilities, Rent/Housing, Travel, Subscriptions, Income, Other. Respond with JSON array: [{"id": number, "category": "string", "confidence": number between 0.7 and 0.99}]. Nothing else.`;

  try {
    const result = await callClaude(apiKey, systemPrompt, `Categorize these transactions:\n${descriptions}`);
    const categories = JSON.parse(result);
    const catMap = {};
    categories.forEach(c => { catMap[c.id] = c; });
    return txns.map(t => catMap[t.id] ? { ...t, category: catMap[t.id].category, confidence: catMap[t.id].confidence } : t);
  } catch (e) {
    console.error('Categorization error:', e);
    return txns;
  }
}

// ═══════════════════════════════════════════
// TOOLTIP COMPONENT
// ═══════════════════════════════════════════
function TooltipWrap({ text, children }) {
  return (
    <span className="tooltip-wrapper">
      {children}
      <span className="tooltip-text">{text}</span>
    </span>
  );
}

// ═══════════════════════════════════════════
// CUSTOM CHART TOOLTIP
// ═══════════════════════════════════════════
function CustomTooltip({ active, payload, label }) {
  if (!active || !payload?.length) return null;
  return (
    <div style={{
      background: 'rgba(15,22,41,0.95)', border: '1px solid rgba(255,255,255,0.1)',
      borderRadius: 10, padding: '12px 16px', backdropFilter: 'blur(20px)',
      boxShadow: '0 8px 30px rgba(0,0,0,0.4)'
    }}>
      <p style={{ color: '#94a3b8', fontSize: 12, marginBottom: 6 }}>{label}</p>
      {payload.map((p, i) => (
        <p key={i} style={{ color: p.color, fontSize: 14, fontWeight: 600 }}>
          {p.name}: ${typeof p.value === 'number' ? p.value.toLocaleString() : p.value}
        </p>
      ))}
    </div>
  );
}

// ═══════════════════════════════════════════
// SKELETON COMPONENT
// ═══════════════════════════════════════════
function SkeletonBlock({ lines = 3 }) {
  return (
    <div style={{ padding: 20 }}>
      {Array.from({ length: lines }).map((_, i) => (
        <div key={i} className={`skeleton skeleton-line ${i % 3 === 0 ? 'w60' : i % 3 === 1 ? 'w80' : 'w40'}`} />
      ))}
    </div>
  );
}

// ═══════════════════════════════════════════
// TOAST SYSTEM
// ═══════════════════════════════════════════
function ToastContainer({ toasts, onRemove }) {
  return (
    <div className="toast-container">
      {toasts.map(t => (
        <div key={t.id} className={`toast ${t.type}`}>
          {t.type === 'success' && <Check size={16} style={{ color: COLORS.emerald }} />}
          {t.type === 'error' && <X size={16} style={{ color: COLORS.rose }} />}
          {t.type === 'info' && <Sparkles size={16} style={{ color: COLORS.indigo }} />}
          <span style={{ flex: 1 }}>{t.message}</span>
          <X size={14} style={{ cursor: 'pointer', opacity: 0.5 }} onClick={() => onRemove(t.id)} />
        </div>
      ))}
    </div>
  );
}

// ═══════════════════════════════════════════
// MAIN APP
// ═══════════════════════════════════════════
export default function App() {
  const [activeTab, setActiveTab] = useState('overview');
  const [transactions, setTransactions] = useState([]);
  const [apiKey, setApiKey] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('All');
  const [selectedMonth, setSelectedMonth] = useState('All');
  const [toasts, setToasts] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [isCategorizing, setIsCategorizing] = useState(false);
  const [dragOver, setDragOver] = useState(false);
  const [aiMessages, setAiMessages] = useState([
    { role: 'assistant', content: 'Hello! I\'m your AI Financial Advisor powered by Claude. Upload your transactions or use the demo data, and I\'ll help you understand your spending patterns, find savings opportunities, and plan your budget. Ask me anything about your finances! 💰' }
  ]);
  const [aiInput, setAiInput] = useState('');
  const [aiStreaming, setAiStreaming] = useState(false);
  const [aiInsights, setAiInsights] = useState(null);
  const [insightsLoading, setInsightsLoading] = useState(false);
  const fileInputRef = useRef(null);
  const chatEndRef = useRef(null);

  // Load demo data on mount
  useEffect(() => {
    const demo = generateDemoTransactions();
    const withAnomalies = detectAnomalies(demo);
    setTransactions(withAnomalies);
  }, []);

  // Auto scroll chat
  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [aiMessages]);

  const addToast = useCallback((message, type = 'info') => {
    const id = Date.now();
    setToasts(prev => [...prev, { id, message, type }]);
    setTimeout(() => setToasts(prev => prev.filter(t => t.id !== id)), 4000);
  }, []);

  const removeToast = useCallback((id) => {
    setToasts(prev => prev.filter(t => t.id !== id));
  }, []);

  // File handling
  const handleFileUpload = useCallback((file) => {
    if (!file) return;
    setIsLoading(true);
    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const parsed = parseCSV(e.target.result);
        if (parsed.length === 0) {
          addToast('No valid transactions found in CSV', 'error');
          setIsLoading(false);
          return;
        }
        const withAnomalies = detectAnomalies(parsed);
        setTransactions(withAnomalies);
        addToast(`Loaded ${parsed.length} transactions from ${file.name}`, 'success');
        setActiveTab('transactions');
      } catch (err) {
        addToast('Failed to parse CSV file', 'error');
      }
      setIsLoading(false);
    };
    reader.readAsText(file);
  }, [addToast]);

  const handleDrop = useCallback((e) => {
    e.preventDefault();
    setDragOver(false);
    const file = e.dataTransfer.files?.[0];
    if (file && file.name.endsWith('.csv')) handleFileUpload(file);
    else addToast('Please upload a CSV file', 'error');
  }, [handleFileUpload, addToast]);

  const handleDragOver = useCallback((e) => { e.preventDefault(); setDragOver(true); }, []);
  const handleDragLeave = useCallback(() => setDragOver(false), []);

  // AI Categorization
  const handleCategorize = useCallback(async () => {
    if (!apiKey) { addToast('Enter your Claude API key to enable AI features', 'error'); return; }
    setIsCategorizing(true);
    addToast('AI is categorizing transactions...', 'info');
    try {
      const result = await categorizeTxns(apiKey, transactions);
      const withAnomalies = detectAnomalies(result);
      setTransactions(withAnomalies);
      addToast('Transactions categorized successfully!', 'success');
    } catch (e) {
      addToast(`Categorization failed: ${e.message}`, 'error');
    }
    setIsCategorizing(false);
  }, [apiKey, transactions, addToast]);

  // AI Insights
  const generateInsights = useCallback(async () => {
    if (!apiKey) { addToast('Enter your Claude API key to generate insights', 'error'); return; }
    setInsightsLoading(true);
    const analytics = computeAnalytics(transactions);
    const kpis = computeKPIs(transactions);
    const summary = `Monthly spending: $${kpis.totalSpent.value.toFixed(0)}, Income: $${kpis.totalIncome.value.toFixed(0)}, Savings: $${kpis.netSavings.value.toFixed(0)}.
Category breakdown: ${analytics.categoryBreakdown.map(c => `${c.name}: $${c.value}`).join(', ')}.
Anomalies: ${transactions.filter(t => t.isAnomaly).map(t => `${t.description}: $${Math.abs(t.amount)}`).join(', ')}.`;

    try {
      const result = await callClaude(
        apiKey,
        'You are a senior financial advisor. Analyze spending data and provide actionable insights. Format response as JSON with keys: budgetAdvice (string), savingTips (array of strings with $ amounts), overspending (array of {area, amount, suggestion}), prediction (string with predicted next month total). Be specific with numbers.',
        summary
      );
      setAiInsights(JSON.parse(result));
      addToast('AI insights generated!', 'success');
    } catch (e) {
      addToast(`Insights failed: ${e.message}`, 'error');
    }
    setInsightsLoading(false);
  }, [apiKey, transactions, addToast]);

  // AI Chat
  const sendAiMessage = useCallback(async () => {
    if (!aiInput.trim()) return;
    const userMsg = aiInput.trim();
    setAiInput('');
    setAiMessages(prev => [...prev, { role: 'user', content: userMsg }]);

    if (!apiKey) {
      setAiMessages(prev => [...prev, {
        role: 'assistant',
        content: '⚠️ Please enter your Claude API key in the sidebar to enable AI features. I\'m currently in demo mode and can\'t process your request.'
      }]);
      return;
    }

    setAiStreaming(true);
    setAiMessages(prev => [...prev, { role: 'assistant', content: '', streaming: true }]);

    const analytics = computeAnalytics(transactions);
    const kpis = computeKPIs(transactions);
    const context = `User's financial data: Monthly spending $${kpis.totalSpent.value.toFixed(0)}, Income $${kpis.totalIncome.value.toFixed(0)}, Savings rate ${kpis.savingsRate.value.toFixed(1)}%. Categories: ${analytics.categoryBreakdown.map(c => `${c.name}: $${c.value}`).join(', ')}. ${transactions.length} total transactions.`;

    try {
      await callClaude(
        apiKey,
        `You are a friendly AI financial advisor. You have access to the user's spending data. Provide specific, actionable advice. Be concise but helpful. Use emoji sparingly. Context: ${context}`,
        userMsg,
        (streamedText) => {
          setAiMessages(prev => {
            const updated = [...prev];
            updated[updated.length - 1] = { role: 'assistant', content: streamedText, streaming: true };
            return updated;
          });
        }
      );
      setAiMessages(prev => {
        const updated = [...prev];
        updated[updated.length - 1] = { ...updated[updated.length - 1], streaming: false };
        return updated;
      });
    } catch (e) {
      setAiMessages(prev => {
        const updated = [...prev];
        updated[updated.length - 1] = { role: 'assistant', content: `Error: ${e.message}`, streaming: false };
        return updated;
      });
    }
    setAiStreaming(false);
  }, [aiInput, apiKey, transactions]);

  // Manual category override
  const handleCategoryChange = useCallback((id, newCat) => {
    setTransactions(prev => {
      const updated = prev.map(t => t.id === id ? { ...t, category: newCat, confidence: 1.0 } : t);
      return detectAnomalies(updated);
    });
    addToast('Category updated', 'success');
  }, [addToast]);

  // Computed data
  const analytics = useMemo(() => computeAnalytics(transactions), [transactions]);
  const kpis = useMemo(() => computeKPIs(transactions), [transactions]);
  const anomalies = useMemo(() => transactions.filter(t => t.isAnomaly), [transactions]);

  const availableMonths = useMemo(() => {
    const months = new Set(transactions.map(t => getMonthKey(t.date)));
    return ['All', ...Array.from(months).sort()];
  }, [transactions]);

  const filteredTransactions = useMemo(() => {
    return transactions.filter(t => {
      if (categoryFilter !== 'All' && t.category !== categoryFilter) return false;
      if (selectedMonth !== 'All' && getMonthKey(t.date) !== selectedMonth) return false;
      if (searchQuery) {
        const q = searchQuery.toLowerCase();
        return t.description.toLowerCase().includes(q) || t.category.toLowerCase().includes(q);
      }
      return true;
    });
  }, [transactions, categoryFilter, selectedMonth, searchQuery]);

  // Navigation
  const navItems = [
    { id: 'overview', label: 'Overview', icon: LayoutDashboard },
    { id: 'transactions', label: 'Transactions', icon: Receipt },
    { id: 'analytics', label: 'Analytics', icon: BarChart3 },
    { id: 'advisor', label: 'AI Advisor', icon: Bot },
    { id: 'alerts', label: 'Alerts', icon: AlertTriangle, badge: anomalies.length },
  ];

  // ═══════════════════════════════════════════
  // RENDER: OVERVIEW PAGE
  // ═══════════════════════════════════════════
  const renderOverview = () => (
    <div className="page-enter">
      {/* KPIs */}
      <div className="kpi-grid">
        <div className="kpi-card rose">
          <div className="kpi-icon rose"><DollarSign size={22} /></div>
          <div className="kpi-label">Total Spent</div>
          <div className="kpi-value">${kpis.totalSpent.value.toLocaleString(undefined, { maximumFractionDigits: 0 })}</div>
          <span className={`kpi-change ${kpis.totalSpent.change > 0 ? 'up' : 'down'}`}>
            {kpis.totalSpent.change > 0 ? <TrendingUp size={14} /> : <TrendingDown size={14} />}
            {Math.abs(kpis.totalSpent.change)}% MoM
          </span>
        </div>
        <div className="kpi-card emerald">
          <div className="kpi-icon emerald"><Wallet size={22} /></div>
          <div className="kpi-label">Total Income</div>
          <div className="kpi-value">${kpis.totalIncome.value.toLocaleString(undefined, { maximumFractionDigits: 0 })}</div>
          <span className={`kpi-change ${kpis.totalIncome.change >= 0 ? 'up' : 'down'}`}>
            {kpis.totalIncome.change >= 0 ? <TrendingUp size={14} /> : <TrendingDown size={14} />}
            {Math.abs(kpis.totalIncome.change)}% MoM
          </span>
        </div>
        <div className="kpi-card indigo">
          <div className="kpi-icon indigo"><PiggyBank size={22} /></div>
          <div className="kpi-label">Net Savings</div>
          <div className="kpi-value" style={{ color: kpis.netSavings.value >= 0 ? COLORS.emerald : COLORS.rose }}>
            ${Math.abs(kpis.netSavings.value).toLocaleString(undefined, { maximumFractionDigits: 0 })}
          </div>
          <span className={`kpi-change ${kpis.netSavings.change >= 0 ? 'up' : 'down'}`}>
            {kpis.netSavings.change >= 0 ? <TrendingUp size={14} /> : <TrendingDown size={14} />}
            {Math.abs(kpis.netSavings.change)}% MoM
          </span>
        </div>
        <div className="kpi-card amber">
          <div className="kpi-icon amber"><Percent size={22} /></div>
          <div className="kpi-label">Savings Rate</div>
          <div className="kpi-value">{kpis.savingsRate.value.toFixed(1)}%</div>
          <span className={`kpi-change ${kpis.savingsRate.change >= 0 ? 'up' : 'down'}`}>
            {kpis.savingsRate.change >= 0 ? <TrendingUp size={14} /> : <TrendingDown size={14} />}
            {Math.abs(kpis.savingsRate.change)}pts
          </span>
        </div>
      </div>

      {/* Charts Grid */}
      <div className="charts-grid">
        {/* Donut Chart */}
        <div className="glass-card">
          <div className="card-header">
            <span className="card-title"><PieChart size={18} /> Category Breakdown</span>
          </div>
          <ResponsiveContainer width="100%" height={280}>
            <PieChart>
              <Pie
                data={analytics.categoryBreakdown}
                cx="50%" cy="50%"
                innerRadius={70} outerRadius={110}
                paddingAngle={3}
                dataKey="value"
                animationBegin={0}
                animationDuration={800}
              >
                {analytics.categoryBreakdown.map((entry, i) => (
                  <Cell key={i} fill={CATEGORY_COLORS[entry.name] || '#64748b'} stroke="transparent" />
                ))}
              </Pie>
              <Tooltip content={<CustomTooltip />} />
              <Legend
                verticalAlign="bottom"
                formatter={(value) => <span style={{ color: '#94a3b8', fontSize: 12 }}>{value}</span>}
              />
            </PieChart>
          </ResponsiveContainer>
        </div>

        {/* Area Chart */}
        <div className="glass-card">
          <div className="card-header">
            <span className="card-title"><TrendingUp size={18} /> Spending Trend</span>
          </div>
          <ResponsiveContainer width="100%" height={280}>
            <AreaChart data={analytics.dailyTrend}>
              <defs>
                <linearGradient id="spendGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor={COLORS.indigo} stopOpacity={0.3} />
                  <stop offset="95%" stopColor={COLORS.indigo} stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
              <XAxis dataKey="date" tick={{ fill: '#64748b', fontSize: 11 }} axisLine={false} tickLine={false} interval="preserveStartEnd" />
              <YAxis tick={{ fill: '#64748b', fontSize: 11 }} axisLine={false} tickLine={false} />
              <Tooltip content={<CustomTooltip />} />
              <Area type="monotone" dataKey="amount" stroke={COLORS.indigo} fillOpacity={1} fill="url(#spendGrad)" strokeWidth={2} animationDuration={1000} name="Spending" />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        {/* Bar Chart */}
        <div className="glass-card">
          <div className="card-header">
            <span className="card-title"><BarChart3 size={18} /> Income vs Expenses</span>
          </div>
          <ResponsiveContainer width="100%" height={280}>
            <BarChart data={analytics.monthlyBars} barGap={4}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
              <XAxis dataKey="name" tick={{ fill: '#64748b', fontSize: 11 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: '#64748b', fontSize: 11 }} axisLine={false} tickLine={false} />
              <Tooltip content={<CustomTooltip />} />
              <Bar dataKey="income" fill={COLORS.emerald} radius={[4, 4, 0, 0]} name="Income" animationDuration={800} />
              <Bar dataKey="expenses" fill={COLORS.rose} radius={[4, 4, 0, 0]} name="Expenses" animationDuration={800} animationBegin={200} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Line Chart — Running Balance */}
        <div className="glass-card">
          <div className="card-header">
            <span className="card-title"><TrendingUp size={18} /> Running Balance</span>
          </div>
          <ResponsiveContainer width="100%" height={280}>
            <LineChart data={analytics.balanceData}>
              <defs>
                <linearGradient id="balGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor={COLORS.emerald} stopOpacity={0.2} />
                  <stop offset="95%" stopColor={COLORS.emerald} stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
              <XAxis dataKey="date" tick={{ fill: '#64748b', fontSize: 11 }} axisLine={false} tickLine={false} interval="preserveStartEnd" />
              <YAxis tick={{ fill: '#64748b', fontSize: 11 }} axisLine={false} tickLine={false} />
              <Tooltip content={<CustomTooltip />} />
              <Line type="monotone" dataKey="balance" stroke={COLORS.emerald} strokeWidth={2.5} dot={false} name="Balance" animationDuration={1200} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Budget Utilization */}
      <div className="glass-card" style={{ marginBottom: 28 }}>
        <div className="card-header">
          <span className="card-title"><Shield size={18} /> Budget Utilization — {kpis.currentMonth}</span>
        </div>
        {analytics.budgetData.map((b, i) => (
          <div className="budget-item" key={i}>
            <span className="budget-label" style={{ color: CATEGORY_COLORS[b.name] }}>{b.name}</span>
            <div className="budget-bar-track">
              <div
                className="budget-bar-fill"
                style={{
                  width: `${Math.min(b.pct, 100)}%`,
                  background: b.pct > 100
                    ? `linear-gradient(90deg, ${COLORS.rose}, ${COLORS.pink})`
                    : b.pct > 75
                    ? `linear-gradient(90deg, ${COLORS.amber}, ${COLORS.orange})`
                    : `linear-gradient(90deg, ${CATEGORY_COLORS[b.name]}, ${CATEGORY_COLORS[b.name]}88)`
                }}
              />
            </div>
            <span className="budget-pct" style={{ color: b.pct > 100 ? COLORS.rose : b.pct > 75 ? COLORS.amber : COLORS.emerald }}>
              {b.pct}%
            </span>
          </div>
        ))}
      </div>
    </div>
  );

  // ═══════════════════════════════════════════
  // RENDER: TRANSACTIONS PAGE
  // ═══════════════════════════════════════════
  const renderTransactions = () => (
    <div className="page-enter">
      {/* Upload Zone */}
      <div
        className={`upload-zone glass-card ${dragOver ? 'drag-over' : ''}`}
        style={{ marginBottom: 24 }}
        onDrop={handleDrop}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onClick={() => fileInputRef.current?.click()}
      >
        <input ref={fileInputRef} type="file" accept=".csv" hidden onChange={(e) => handleFileUpload(e.target.files?.[0])} />
        <div className="upload-icon"><Upload size={28} /></div>
        <h3>Drop your CSV file here</h3>
        <p>or <span className="browse-link">browse files</span> — supports Date, Description, Amount, Category columns</p>
      </div>

      {/* Filter Bar */}
      <div className="glass-card" style={{ marginBottom: 20 }}>
        <div className="filter-bar">
          <div className="search-input-wrapper">
            <Search size={16} />
            <input
              className="search-input"
              placeholder="Search transactions..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
          <TooltipWrap text="AI Auto-Categorize">
            <button className="btn btn-primary" onClick={handleCategorize} disabled={isCategorizing}>
              {isCategorizing ? <RefreshCw size={16} className="spin" /> : <Sparkles size={16} />}
              {isCategorizing ? 'Categorizing...' : 'AI Categorize'}
            </button>
          </TooltipWrap>
          <TooltipWrap text="Export transactions (coming soon)">
            <button className="btn btn-ghost"><Download size={16} /> Export</button>
          </TooltipWrap>
        </div>
        <div className="category-chips">
          <button className={`chip ${categoryFilter === 'All' ? 'active' : ''}`} onClick={() => setCategoryFilter('All')}>All</button>
          {ALL_CATEGORIES.map(cat => (
            <button key={cat} className={`chip ${categoryFilter === cat ? 'active' : ''}`} onClick={() => setCategoryFilter(cat)}>
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Table */}
      <div className="glass-card">
        <div className="card-header">
          <span className="card-title"><Receipt size={18} /> Transactions ({filteredTransactions.length})</span>
        </div>
        {isLoading || isCategorizing ? <SkeletonBlock lines={8} /> : (
          <div className="tx-table-wrapper">
            <table className="tx-table">
              <thead>
                <tr>
                  <th>Date</th>
                  <th>Description</th>
                  <th>Amount</th>
                  <th>Category</th>
                  <th>Confidence</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {filteredTransactions.map(tx => (
                  <tr key={tx.id}>
                    <td style={{ color: '#94a3b8', fontSize: 13 }}>
                      {new Date(tx.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: '2-digit' })}
                    </td>
                    <td style={{ fontWeight: 500 }}>{tx.description}</td>
                    <td className={`tx-amount ${tx.amount > 0 ? 'income' : 'expense'}`}>
                      {tx.amount > 0 ? '+' : ''}${Math.abs(tx.amount).toLocaleString(undefined, { minimumFractionDigits: 2 })}
                    </td>
                    <td>
                      <select
                        className="category-select"
                        value={tx.category}
                        onChange={(e) => handleCategoryChange(tx.id, e.target.value)}
                        style={{ borderColor: `${CATEGORY_COLORS[tx.category]}44`, color: CATEGORY_COLORS[tx.category] }}
                      >
                        {ALL_CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
                      </select>
                    </td>
                    <td>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                        <div className="confidence-bar">
                          <div
                            className={`confidence-fill ${tx.confidence > 0.85 ? 'high' : tx.confidence > 0.7 ? 'medium' : 'low'}`}
                            style={{ width: `${tx.confidence * 100}%` }}
                          />
                        </div>
                        <span style={{ fontSize: 11, color: '#64748b' }}>{(tx.confidence * 100).toFixed(0)}%</span>
                      </div>
                    </td>
                    <td>
                      {tx.isAnomaly && (
                        <TooltipWrap text={tx.anomalyReason}>
                          <span className="anomaly-badge">⚠ Unusual</span>
                        </TooltipWrap>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );

  // ═══════════════════════════════════════════
  // RENDER: ANALYTICS PAGE
  // ═══════════════════════════════════════════
  const renderAnalytics = () => (
    <div className="page-enter">
      <div className="charts-grid">
        {/* Large Donut */}
        <div className="glass-card">
          <div className="card-header">
            <span className="card-title"><Eye size={18} /> Spending by Category</span>
          </div>
          <ResponsiveContainer width="100%" height={350}>
            <PieChart>
              <Pie
                data={analytics.categoryBreakdown}
                cx="50%" cy="50%"
                innerRadius={80} outerRadius={130}
                paddingAngle={2}
                dataKey="value"
                animationDuration={1000}
                label={({ name, pct }) => `${name} (${pct}%)`}
                labelLine={false}
              >
                {analytics.categoryBreakdown.map((entry, i) => (
                  <Cell key={i} fill={CATEGORY_COLORS[entry.name] || '#64748b'} stroke="transparent" />
                ))}
              </Pie>
              <Tooltip content={<CustomTooltip />} />
            </PieChart>
          </ResponsiveContainer>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginTop: 16, justifyContent: 'center' }}>
            {analytics.categoryBreakdown.map((c, i) => (
              <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 12, color: '#94a3b8' }}>
                <div style={{ width: 8, height: 8, borderRadius: 2, background: CATEGORY_COLORS[c.name] }} />
                {c.name}: ${c.value.toLocaleString()}
              </div>
            ))}
          </div>
        </div>

        {/* Monthly Trend Area */}
        <div className="glass-card">
          <div className="card-header">
            <span className="card-title"><TrendingUp size={18} /> 6-Month Spending Trend</span>
          </div>
          <ResponsiveContainer width="100%" height={350}>
            <AreaChart data={analytics.dailyTrend}>
              <defs>
                <linearGradient id="areaGrad2" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor={COLORS.violet} stopOpacity={0.4} />
                  <stop offset="95%" stopColor={COLORS.violet} stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
              <XAxis dataKey="date" tick={{ fill: '#64748b', fontSize: 10 }} axisLine={false} tickLine={false} interval={Math.floor(analytics.dailyTrend.length / 8)} />
              <YAxis tick={{ fill: '#64748b', fontSize: 11 }} axisLine={false} tickLine={false} />
              <Tooltip content={<CustomTooltip />} />
              <Area type="monotone" dataKey="amount" stroke={COLORS.violet} fill="url(#areaGrad2)" strokeWidth={2} name="Daily Spend" animationDuration={1200} />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        {/* Full-width bar chart */}
        <div className="glass-card full-width">
          <div className="card-header">
            <span className="card-title"><BarChart3 size={18} /> Monthly Income vs Expenses</span>
          </div>
          <ResponsiveContainer width="100%" height={320}>
            <BarChart data={analytics.monthlyBars} barGap={8}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
              <XAxis dataKey="name" tick={{ fill: '#64748b', fontSize: 12 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: '#64748b', fontSize: 12 }} axisLine={false} tickLine={false} />
              <Tooltip content={<CustomTooltip />} />
              <Legend formatter={(v) => <span style={{ color: '#94a3b8', fontSize: 13 }}>{v}</span>} />
              <Bar dataKey="income" fill={COLORS.emerald} radius={[6, 6, 0, 0]} name="Income" animationDuration={800} />
              <Bar dataKey="expenses" fill={COLORS.rose} radius={[6, 6, 0, 0]} name="Expenses" animationDuration={800} animationBegin={300} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Running Balance */}
        <div className="glass-card">
          <div className="card-header">
            <span className="card-title"><ArrowUpRight size={18} /> Balance Tracker</span>
          </div>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={analytics.balanceData}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
              <XAxis dataKey="date" tick={{ fill: '#64748b', fontSize: 10 }} axisLine={false} tickLine={false} interval="preserveStartEnd" />
              <YAxis tick={{ fill: '#64748b', fontSize: 11 }} axisLine={false} tickLine={false} />
              <Tooltip content={<CustomTooltip />} />
              <Line type="monotone" dataKey="balance" stroke={COLORS.cyan} strokeWidth={2.5} dot={false} name="Balance" animationDuration={1500} />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Radial Bar Chart — Budget */}
        <div className="glass-card">
          <div className="card-header">
            <span className="card-title"><Shield size={18} /> Budget Utilization</span>
          </div>
          <ResponsiveContainer width="100%" height={300}>
            <RadialBarChart cx="50%" cy="50%" innerRadius="20%" outerRadius="90%" data={analytics.budgetData.map((b, i) => ({ ...b, fill: CATEGORY_COLORS[b.name] || '#64748b' }))} startAngle={180} endAngle={0}>
              <RadialBar background dataKey="pct" label={{ position: 'insideStart', fill: '#fff', fontSize: 11 }} animationDuration={1000} />
              <Tooltip content={({ payload }) => {
                if (!payload?.length) return null;
                const d = payload[0].payload;
                return (
                  <div style={{ background: 'rgba(15,22,41,0.95)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: 10, padding: '10px 14px' }}>
                    <p style={{ fontSize: 13, fontWeight: 600, color: '#f1f5f9' }}>{d.name}</p>
                    <p style={{ fontSize: 12, color: '#94a3b8' }}>${d.spent} / ${d.limit} ({d.pct}%)</p>
                  </div>
                );
              }} />
            </RadialBarChart>
          </ResponsiveContainer>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, justifyContent: 'center' }}>
            {analytics.budgetData.map((b, i) => (
              <span key={i} style={{ fontSize: 11, color: CATEGORY_COLORS[b.name], padding: '2px 8px', background: `${CATEGORY_COLORS[b.name]}15`, borderRadius: 100 }}>{b.name}</span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );

  // ═══════════════════════════════════════════
  // RENDER: AI ADVISOR PAGE
  // ═══════════════════════════════════════════
  const renderAdvisor = () => (
    <div className="page-enter" style={{ display: 'flex', gap: 20, height: 'calc(100vh - 140px)' }}>
      {/* Chat */}
      <div className="glass-card" style={{ flex: 2, display: 'flex', flexDirection: 'column' }}>
        <div className="card-header">
          <span className="card-title"><Bot size={18} /> AI Financial Advisor</span>
          <span style={{ fontSize: 12, color: apiKey ? COLORS.emerald : COLORS.amber }}>
            {apiKey ? '● Connected' : '● Demo Mode'}
          </span>
        </div>
        <div className="ai-messages" style={{ flex: 1, overflowY: 'auto' }}>
          {aiMessages.map((msg, i) => (
            <div key={i} className={`ai-message ${msg.role === 'user' ? 'user' : ''}`}>
              <div className={`ai-avatar ${msg.role === 'user' ? 'user-avatar' : 'bot'}`}>
                {msg.role === 'user' ? '👤' : '🤖'}
              </div>
              <div className="ai-bubble">
                {msg.content || (msg.streaming && (
                  <div className="typing-indicator">
                    <div className="typing-dot" /><div className="typing-dot" /><div className="typing-dot" />
                  </div>
                ))}
                {msg.streaming && msg.content && <span className="cursor-blink" style={{ display: 'inline-block', width: 2, height: 16, background: COLORS.indigo, marginLeft: 2, animation: 'pulse-dot 1s infinite' }} />}
              </div>
            </div>
          ))}
          <div ref={chatEndRef} />
        </div>
        <div className="ai-input-bar">
          <input
            className="ai-input"
            placeholder="Ask your AI advisor anything about your finances..."
            value={aiInput}
            onChange={(e) => setAiInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && !e.shiftKey && sendAiMessage()}
            disabled={aiStreaming}
          />
          <button className="btn btn-primary" onClick={sendAiMessage} disabled={aiStreaming || !aiInput.trim()}>
            <Send size={16} />
          </button>
        </div>
      </div>

      {/* Insights Panel */}
      <div className="glass-card" style={{ flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
        <div className="card-header">
          <span className="card-title"><Zap size={18} /> AI Insights</span>
          <button className="btn btn-ghost" style={{ fontSize: 12, padding: '6px 14px' }} onClick={generateInsights} disabled={insightsLoading}>
            {insightsLoading ? <RefreshCw size={14} className="spin" /> : <Sparkles size={14} />}
            Generate
          </button>
        </div>
        <div style={{ flex: 1, overflowY: 'auto' }}>
          {insightsLoading ? <SkeletonBlock lines={6} /> : aiInsights ? (
            <>
              <div className="insight-card">
                <h4>💡 Budget Advice</h4>
                <p>{aiInsights.budgetAdvice}</p>
              </div>
              {aiInsights.savingTips?.map((tip, i) => (
                <div key={i} className="insight-card">
                  <h4>💰 Saving Tip #{i + 1}</h4>
                  <p>{tip}</p>
                </div>
              ))}
              {aiInsights.overspending?.map((os, i) => (
                <div key={i} className="insight-card" style={{ borderColor: 'rgba(239,68,68,0.2)', background: 'rgba(239,68,68,0.03)' }}>
                  <h4 style={{ color: COLORS.rose }}>🔴 Overspending: {os.area}</h4>
                  <p>${os.amount} — {os.suggestion}</p>
                </div>
              ))}
              {aiInsights.prediction && (
                <div className="insight-card" style={{ borderColor: 'rgba(99,102,241,0.2)', background: 'rgba(99,102,241,0.03)' }}>
                  <h4 style={{ color: COLORS.indigo }}>🔮 Next Month Prediction</h4>
                  <p>{aiInsights.prediction}</p>
                </div>
              )}
            </>
          ) : (
            <div style={{ textAlign: 'center', padding: 40, color: '#64748b' }}>
              <Sparkles size={40} style={{ marginBottom: 16, opacity: 0.3 }} />
              <p style={{ fontSize: 14 }}>Click "Generate" to get personalized AI insights based on your spending data</p>
              {!apiKey && <p style={{ fontSize: 12, marginTop: 8, color: COLORS.amber }}>Requires Claude API key</p>}
            </div>
          )}
        </div>
      </div>
    </div>
  );

  // ═══════════════════════════════════════════
  // RENDER: ALERTS PAGE
  // ═══════════════════════════════════════════
  const renderAlerts = () => (
    <div className="page-enter">
      <div className="glass-card" style={{ marginBottom: 20 }}>
        <div className="card-header">
          <span className="card-title"><AlertTriangle size={18} style={{ color: COLORS.rose }} /> Spending Anomalies ({anomalies.length})</span>
        </div>
        <p style={{ color: '#94a3b8', fontSize: 13, marginBottom: 20 }}>
          Transactions flagged as 2× above the category average spend
        </p>
        {anomalies.length === 0 ? (
          <div style={{ textAlign: 'center', padding: 40, color: '#64748b' }}>
            <Shield size={40} style={{ marginBottom: 16, opacity: 0.3 }} />
            <p>No spending anomalies detected. You're on track! 🎉</p>
          </div>
        ) : (
          anomalies.map((tx, i) => (
            <div className="alert-item" key={i} style={{ animationDelay: `${i * 0.1}s` }}>
              <div className="alert-icon"><AlertTriangle size={18} /></div>
              <div className="alert-content" style={{ flex: 1 }}>
                <h4>{tx.description}</h4>
                <p>{tx.anomalyReason}</p>
                <div className="alert-meta">
                  {new Date(tx.date).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })} •
                  <span style={{ color: COLORS.rose, fontWeight: 600 }}> ${Math.abs(tx.amount).toFixed(2)}</span> •
                  <span style={{ color: CATEGORY_COLORS[tx.category] }}> {tx.category}</span>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );

  // ═══════════════════════════════════════════
  // MAIN RENDER
  // ═══════════════════════════════════════════
  const renderPage = () => {
    switch (activeTab) {
      case 'overview': return renderOverview();
      case 'transactions': return renderTransactions();
      case 'analytics': return renderAnalytics();
      case 'advisor': return renderAdvisor();
      case 'alerts': return renderAlerts();
      default: return renderOverview();
    }
  };

  return (
    <>
      <ToastContainer toasts={toasts} onRemove={removeToast} />

      {/* Sidebar */}
      <aside className="sidebar">
        <div className="sidebar-brand">
          <div className="sidebar-brand-icon">F</div>
          <div>
            <h1>FinanceAI</h1>
            <span>Smart Dashboard</span>
          </div>
        </div>

        {navItems.map(item => (
          <div
            key={item.id}
            className={`nav-item ${activeTab === item.id ? 'active' : ''}`}
            onClick={() => setActiveTab(item.id)}
          >
            <item.icon size={18} />
            {item.label}
            {item.badge > 0 && <span className="nav-badge">{item.badge}</span>}
          </div>
        ))}

        <div className="sidebar-footer">
          <div className="api-key-input-wrapper">
            <label>Claude API Key</label>
            <input
              className="api-key-input"
              type="password"
              placeholder="sk-ant-..."
              value={apiKey}
              onChange={(e) => setApiKey(e.target.value)}
            />
            <div className={`api-key-status ${apiKey ? 'connected' : 'demo'}`}>
              <div className={`status-dot ${apiKey ? 'green' : 'amber'}`} />
              {apiKey ? 'API Connected' : 'Demo Mode'}
            </div>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="main-content">
        <div className="page-header">
          <h2>{navItems.find(n => n.id === activeTab)?.label || 'Overview'}</h2>
          <div className="page-header-actions">
            <div className="month-selector">
              {availableMonths.map(m => (
                <button
                  key={m}
                  className={`month-btn ${selectedMonth === m ? 'active' : ''}`}
                  onClick={() => setSelectedMonth(m)}
                >
                  {m === 'All' ? 'All' : getMonthLabel(m)}
                </button>
              ))}
            </div>
          </div>
        </div>

        {renderPage()}
      </main>

      <style>{`
        @keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
        .spin { animation: spin 1s linear infinite; }
      `}</style>
    </>
  );
}
