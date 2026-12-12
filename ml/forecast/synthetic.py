"""Deterministic synthetic OHLCV for offline demos. NOT market data."""
from __future__ import annotations

import hashlib

import numpy as np
import pandas as pd


CANON_DAYS = 1500

# Where each synthetic path sits over its last ~3 months: rough NSE price levels (INR) for the large caps the demo uses, so a demo portfolio
# shows believable gains and losses instead of a 90% crash or a 7x jump. These are scale anchors, not quotes.
REFERENCE_CLOSE: dict[str, float] = {
    "TCS": 3450, "INFY": 1580, "WIPRO": 255, "HCLTECH": 1620, "TECHM": 1540,
    "HDFCBANK": 990, "ICICIBANK": 1400, "SBIN": 860, "KOTAKBANK": 2100, "AXISBANK": 1180,
    "RELIANCE": 1420, "ONGC": 245, "NTPC": 345, "POWERGRID": 295, "COALINDIA": 395,
    "MARUTI": 12800, "TMPV": 410, "M&M": 3250, "BAJAJ-AUTO": 8700,
    "HINDUNILVR": 2450, "ITC": 415, "NESTLEIND": 1220, "BRITANNIA": 5800,
    "TATASTEEL": 160, "JSWSTEEL": 1080, "HINDALCO": 740,
    "BHARTIARTL": 1900, "LT": 3700, "ASIANPAINT": 2450, "SUNPHARMA": 1700, "TITAN": 3500, "ULTRACEMCO": 12000,
    "BAJFINANCE": 950, "ADANIENT": 2400, "HDFCLIFE": 760, "DRREDDY": 1250, "CIPLA": 1520,
}


def synthetic_ohlcv(ticker: str, days: int = 700) -> pd.DataFrame:
    """The last `days` rows of one fixed-length path per ticker, so every endpoint shows the same prices for a symbol
    whatever window it asks for (the path used to depend on `days`, so quotes and charts disagreed)."""
    full = _canonical(ticker, max(days, CANON_DAYS))
    return full.tail(days)


def _canonical(ticker: str, days: int) -> pd.DataFrame:
    seed = int(hashlib.sha256(ticker.encode()).hexdigest()[:8], 16)
    rng = np.random.default_rng(seed)
    base = 200 + seed % 3000
    vol = rng.uniform(0.011, 0.022)
    drift = rng.normal(0.0004, 0.0002)
    regime = np.sin(np.linspace(0, rng.uniform(3, 7) * days / 260, days)) * 0.0009
    # GARCH(1,1)-style volatility clustering, as seen in real markets
    sig = np.empty(days)
    s2 = vol**2
    shocks = rng.normal(0, 1, days)
    rets = np.empty(days)
    for i in range(days):
        sig[i] = np.sqrt(s2)
        rets[i] = drift + regime[i] + sig[i] * shocks[i]
        s2 = 0.06 * vol**2 + 0.12 * (sig[i] * shocks[i]) ** 2 + 0.82 * s2
    vol = float(np.mean(sig))
    close = base * np.exp(np.cumsum(rets))
    ref = REFERENCE_CLOSE.get(ticker.upper().removesuffix(".NS"))
    if ref:
        k = ref / close[-60:].mean()  # anchor the recent average, so the last close is near the level but not a round number
        close, base = close * k, base * k
    open_ = np.r_[base, close[:-1]] * (1 + rng.normal(0, 0.002, days))
    span = np.abs(rng.normal(0, 1, days)) * sig * 0.7 * close
    volume = (rng.lognormal(14.2, 0.35, days) * (1 + 6 * np.abs(rets))).astype(int)
    idx = pd.bdate_range(end=pd.Timestamp.today().normalize(), periods=days)
    return pd.DataFrame(
        {
            "open": open_,
            "high": np.maximum(open_, close) + span,
            "low": np.minimum(open_, close) - span,
            "close": close,
            "volume": volume,
        },
        index=idx,
    )
