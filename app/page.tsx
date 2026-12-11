"use client";

import { useState } from "react";

export default function Home() {
  const [dark, setDark] = useState(false);

  const [form, setForm] = useState({
    sellingPrice: "49.99",
    productCost: "15.00",
    shipping: "5.00",
    fee: "12",
    adSpend: "3.00",
  });

  const update = (key: string, value: string) => {
    setForm((prev) => ({ ...prev, [key]: value }));
  };

  const values = Object.fromEntries(
    Object.entries(form).map(([key, value]) => [
      key,
      Math.max(0, Number(value) || 0),
    ])
  );

  const { sellingPrice, productCost, shipping, fee, adSpend } = values;

  const platformFee = sellingPrice * (fee / 100);

  const totalCost =
    productCost + shipping + adSpend + platformFee;

  const netProfit = sellingPrice - totalCost;

  const profitMargin =
    sellingPrice > 0
      ? (netProfit / sellingPrice) * 100
      : 0;

  const breakEvenPrice =
    fee < 100
      ? (productCost + shipping + adSpend) / (1 - fee / 100)
      : null;

  const money = (value: number) =>
    new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
    }).format(value);

  const reset = () => {
    setForm({
      sellingPrice: "0",
      productCost: "0",
      shipping: "0",
      fee: "0",
      adSpend: "0",
    });
  };

  return (
    <main className={dark ? "app dark" : "app"}>
      <div className="container">

        <header className="header">
          <div className="brand">
            <div className="brand-icon">P</div>
            <div>
              <h2>ProfitPilot</h2>
              <span>SELL SMARTER. EARN MORE.</span>
            </div>
          </div>

          <button
            className="theme-btn"
            onClick={() => setDark(!dark)}
            aria-label="Toggle theme"
          >
            {dark ? "☀️ Light Mode" : "🌙 Dark Mode"}
          </button>
        </header>

        <section className="hero">
          <div className="eyebrow">
            <span className="status-dot"></span>
            E-COMMERCE FINANCIAL TOOL
          </div>

          <h1>
            Know Your Profit.
            <br />
            <span>Grow Your Business.</span>
          </h1>

          <p>
            Calculate your real profit, margins and break-even
            price before selling your next product.
          </p>
        </section>

        <section className="calculator-grid">

          <div className="panel input-panel">
            <div className="panel-heading">
              <div>
                <span className="step">01 / INPUTS</span>
                <h2>Product Details</h2>
                <p>Enter your product expenses and pricing.</p>
              </div>
              <div className="heading-icon">✎</div>
            </div>

            <div className="input-group">
              <label htmlFor="sellingPrice">Selling Price</label>
              <div className="input-wrap">
                <span>$</span>
                <input
                  id="sellingPrice"
                  type="number"
                  min="0"
                  step="0.01"
                  value={form.sellingPrice}
                  onChange={(e) =>
                    update("sellingPrice", e.target.value)
                  }
                />
              </div>
              <small>Price customers pay for your product.</small>
            </div>

            <div className="input-group">
              <label htmlFor="productCost">Product Cost</label>
              <div className="input-wrap">
                <span>$</span>
                <input
                  id="productCost"
                  type="number"
                  min="0"
                  step="0.01"
                  value={form.productCost}
                  onChange={(e) =>
                    update("productCost", e.target.value)
                  }
                />
              </div>
              <small>Your product purchase or manufacturing cost.</small>
            </div>

            <div className="input-group">
              <label htmlFor="shipping">Shipping & Packaging</label>
              <div className="input-wrap">
                <span>$</span>
                <input
                  id="shipping"
                  type="number"
                  min="0"
                  step="0.01"
                  value={form.shipping}
                  onChange={(e) =>
                    update("shipping", e.target.value)
                  }
                />
              </div>
              <small>Shipping, delivery and packaging expenses.</small>
            </div>

            <div className="input-group">
              <label htmlFor="fee">Platform Fee</label>
              <div className="input-wrap">
                <input
                  id="fee"
                  type="number"
                  min="0"
                  max="99.99"
                  step="0.01"
                  value={form.fee}
                  onChange={(e) => update("fee", e.target.value)}
                />
                <span>%</span>
              </div>
              <small>Marketplace commission (Amazon, Etsy, etc.).</small>
            </div>

            <div className="input-group">
              <label htmlFor="adSpend">Ad Spend per Unit</label>
              <div className="input-wrap">
                <span>$</span>
                <input
                  id="adSpend"
                  type="number"
                  min="0"
                  step="0.01"
                  value={form.adSpend}
                  onChange={(e) =>
                    update("adSpend", e.target.value)
                  }
                />
              </div>
              <small>Average advertising cost per product sold.</small>
            </div>

            <button className="reset-btn" onClick={reset}>
              ↻ Reset All Values
            </button>
          </div>

          <div className="panel result-panel">
            <div className="panel-heading">
              <div>
                <span className="step">02 / RESULTS</span>
                <h2>Your Profit Analysis</h2>
                <p>Live calculations based on your inputs.</p>
              </div>
              <div className="heading-icon">↗</div>
            </div>

            <div className={`profit-card ${netProfit < 0 ? "loss" : ""}`}>
              <div className="profit-top">
                <span>NET PROFIT PER UNIT</span>
                <span className="live-tag">● LIVE</span>
              </div>

              <h2>{money(netProfit)}</h2>

              <p>
                {netProfit >= 0
                  ? "You're making a profit on each sale."
                  : "Your product is currently operating at a loss."}
              </p>
            </div>

            <div className="metric-grid">
              <div className="metric">
                <div className="metric-icon purple">◉</div>
                <span>Profit Margin</span>
                <h3>{profitMargin.toFixed(2)}%</h3>
                <small>Profit / Selling Price</small>
              </div>

              <div className="metric">
                <div className="metric-icon orange">▤</div>
                <span>Total Cost</span>
                <h3>{money(totalCost)}</h3>
                <small>All costs per unit</small>
              </div>
            </div>

            <div className="break-even">
              <div className="break-icon">◎</div>
              <div>
                <span>BREAK-EVEN PRICE</span>
                <h3>
                  {breakEvenPrice === null
                    ? "Not available"
                    : money(breakEvenPrice)}
                </h3>
                <p>Minimum selling price to cover all costs.</p>
              </div>
            </div>

            <div className="cost-breakdown">
              <h3>Cost Breakdown</h3>

              <div className="cost-row">
                <span>Product Cost</span>
                <strong>{money(productCost)}</strong>
              </div>

              <div className="cost-row">
                <span>Shipping & Packaging</span>
                <strong>{money(shipping)}</strong>
              </div>

              <div className="cost-row">
                <span>Platform Fee ({fee}%)</span>
                <strong>{money(platformFee)}</strong>
              </div>

              <div className="cost-row">
                <span>Advertising Cost</span>
                <strong>{money(adSpend)}</strong>
              </div>

              <div className="cost-row total-row">
                <span>Total Expenses</span>
                <strong>{money(totalCost)}</strong>
              </div>
            </div>
          </div>

        </section>

        <footer>
          <p>© 2026 ProfitPilot. Built for smarter e-commerce decisions.</p>
          <span>Made for sellers, by sellers.</span>
        </footer>

      </div>
    </main>
  );
}
