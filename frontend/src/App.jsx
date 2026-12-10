import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import HomePage from "./pages/HomePage";
import CreateAuctionPage from "./pages/CreateAuctionPage";
import AuctionDetailPage from "./pages/AuctionDetailPage";
import MyBidsPage from "./pages/MyBidsPage";
import DisputesPage from "./pages/DisputesPage";
import NotFoundPage from "./pages/NotFoundPage";

/**
 * App Shell & Multi-Page Routing
 */
export default function App() {
  return (
    <BrowserRouter>
      <Navbar />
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
