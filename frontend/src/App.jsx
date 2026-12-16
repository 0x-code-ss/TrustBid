import { useState } from "react";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import Navbar from "./components/Navbar";
import HomePage from "./pages/HomePage";
import CreateAuctionPage from "./pages/CreateAuctionPage";
import AuctionDetailPage from "./pages/AuctionDetailPage";
import MyBidsPage from "./pages/MyBidsPage";
import DisputesPage from "./pages/DisputesPage";
import NotFoundPage from "./pages/NotFoundPage";

export default function App() {
  const [theme, setTheme] = useState(() => {
    try {
      return localStorage.getItem("theme") === "light" ? "light" : "dark";
    } catch {
      return "dark";
    }
  });

  function toggleTheme() {
    const next = theme === "dark" ? "light" : "dark";
    setTheme(next);
    try {
      localStorage.setItem("theme", next);
    } catch {
      // Keep the toggle working when storage is unavailable.
    }
  }

  return (
    <BrowserRouter>
      <title>TrustBid | Auction Marketplace</title>
      <style>{shellStyles}</style>
      <style>{`:root { color-scheme: ${theme}; }`}</style>
      <Navbar theme={theme} onToggleTheme={toggleTheme} />
      <main className="container">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/create" element={<CreateAuctionPage />} />
          <Route path="/auction/:id" element={<AuctionDetailPage />} />
          <Route path="/my-bids" element={<MyBidsPage />} />
          <Route path="/disputes" element={<DisputesPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </main>
    </BrowserRouter>
  );
}

const shellStyles = `
  :root {
    --bg: light-dark(#effaf2, #091a13);
    --surface: light-dark(#fff, #12291f);
    --header: light-dark(#fff, #0e231a);
    --field: light-dark(#f8fdf9, #081810);
    --text: light-dark(#15342a, #e1f3e8);
    --text-h: light-dark(#0d3022, #f6fff9);
    --muted: light-dark(#456455, #afcdbb);
    --border: light-dark(#bfdccb, #315542);
    --accent: light-dark(#087443, #70e6a3);
    --hover: light-dark(#065b35, #99f3bf);
    --on-accent: light-dark(#fff, #082416);
    --tint: light-dark(#dcf7e6, #1a4330);
    --error: light-dark(#b42318, #ff9a97);
    font-size: 16px;
    line-height: 1.5;
  }
  #root { width: 100%; border: 0; text-align: left; }
  #root * { box-sizing: border-box; }
  .container { width: min(1248px, 100%); padding-inline: clamp(16px, 4vw, 40px); margin: auto; }
  main.container { margin-block: clamp(32px, 5vw, 64px); overflow-wrap: anywhere; }
  h1, h2, h3 { line-height: 1.2; font-weight: 700; letter-spacing: -0.025em; }
  h1 { font-size: clamp(28px, 4vw, 40px); margin: 0 0 10px; }
  h2 { font-size: 22px; }
  p { color: var(--muted); }
  a { color: var(--accent); }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 3px; }
  .panel { border: 1px solid var(--border); background: var(--surface); padding: 20px; border-radius: 14px; }
  .btn-primary, .btn-secondary {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 8px;
    padding: 11px 16px;
    border-radius: 9px;
    font: 600 14px/1.4 var(--sans);
    text-decoration: none;
    cursor: pointer;
  }
  .btn-primary { background: var(--accent); color: var(--on-accent); border: 0; }
  .btn-primary:hover:not(:disabled) { background: var(--hover); }
  .btn-primary:disabled { cursor: not-allowed; }
  .btn-secondary { background: transparent; color: var(--muted); border: 1px solid var(--border); }
  .btn-secondary:hover, .btn-secondary[aria-pressed="true"] {
    color: var(--accent);
    background: var(--tint);
    border-color: var(--accent);
  }
  .page-heading { display: flex; align-items: center; justify-content: space-between; gap: 20px; flex-wrap: wrap; }
  .filters { display: flex; flex-wrap: wrap; gap: 8px; margin: 32px 0 20px; }
  .filters button { padding: 8px 14px; border-radius: 24px; text-transform: capitalize; }
  .auctions { display: grid; grid-template-columns: repeat(auto-fill, minmax(min(100%, 265px), 1fr)); gap: 16px; }
  .auctions h3 { font-size: 19px; }
  .auctions .btn-primary { background: var(--tint); color: var(--accent); }
  .auctions .btn-primary:hover { color: var(--on-accent); }
  .auction-detail { display: grid; grid-template-columns: minmax(0, 1.1fr) minmax(0, 1fr); gap: 18px; }
  .auction-detail .panel + .panel { margin-top: 18px; }
  .sealed-bid { display: grid; gap: 18px; align-content: start; }
  .sealed-bid h2 { margin: 0; }
  .sealed-bid label { display: block; font-size: 14px; font-weight: 600; margin-bottom: 6px; }
  .sealed-bid input, .sealed-bid output {
    display: block;
    width: 100%;
    padding: 12px;
    background: var(--field);
    color: var(--text);
    font: inherit;
    border: 1px solid light-dark(#81aa94, #628c75);
    border-radius: 8px;
  }
  .sealed-bid input[aria-invalid="true"] { border-color: var(--error); }
  #bid-error { margin-top: 6px; font-size: 14px; color: var(--error); }
  .secret-field { position: relative; }
  .secret-field input { padding-right: 68px; }
  .secret-field button {
    position: absolute;
    inset: 3px 3px 3px auto;
    padding-inline: 12px;
    border: 0;
    border-radius: 6px;
    color: var(--accent);
    background: transparent;
    font: 600 14px var(--sans);
    cursor: pointer;
  }
  .secret-field button:hover { background: var(--tint); }
  .sealed-bid output {
    font: 14px/1.5 var(--mono);
    overflow-wrap: anywhere;
    color: var(--accent);
    border: 1px dashed var(--accent);
  }
  .sealed-bid .btn-primary:disabled { background: var(--tint); color: var(--muted); }
  @media (max-width: 720px) {
    .filters { gap: 5px; margin-block: 24px 16px; }
    .filters button { flex: auto; font-size: 12px; padding: 10px 6px; }
    .auction-detail { grid-template-columns: minmax(0, 1fr); }
  }
`;
