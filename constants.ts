export const RISK_REWARD_RATIOS = [
  { value: '1:1', label: '1:1' },
  { value: '1:2', label: '1:2' },
  { value: '1:3', label: '1:3' },
  { value: '1:5', label: '1:5' },
  { value: '1:7', label: '1:7' },
];

export const TRADING_STYLES = [
  { value: 'Scalping', label: 'Scalping (very short-term)' },
  { value: 'Day Trading', label: 'Day Trading (intraday)' },
  { value: 'Swing Trading', label: 'Swing Trading (multi-day)' },
];

export const FOREX_STRATEGIES = [
  'Order Block (Institutional Concept)',
  'Break of Structure (BOS) & Change of Character (CHoCH)',
  'Inside Bar Breakout',
  'Fakeout / Stop Hunt',
  'Supply & Demand Zones',
].join(', ');

export const SYNTHETIC_STRATEGIES = [
  'Volatility Squeeze Release (Mean-Reversion Booster)',
  'Algorithmic Rejection at Round Numbers',
  'Momentum Ignition & Follow-Through',
  'False Spike & Immediate Reversion',
  'Session Open / Volatility Shift Scalp',
].join(', ');