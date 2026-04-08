import { BrowserRouter, Routes, Route } from "react-router-dom"

import Home from "./pages/Home"
import Login from "./pages/Login"
import Register from "./pages/Register"

/* ================= ADMIN ================= */
import AdminDashboard from "./pages/AdminDashboard"
import AdminExplore from "./pages/AdminExplore"
import AdminTour from "./pages/AdminTour"
import AdminDiscussion from "./pages/AdminDiscussion"
import ContentApproval from "./pages/ContentApproval"
import ManageUsers from "./pages/ManageUsers"

/* ================= ENTHUSIAST ================= */
import EnthusiastDashboard from "./pages/EnthusiastDashboard"
import EnthusiastTour from "./pages/EnthusiastTour"
import EnthusiastExplore from "./pages/EnthusiastExplore"
import EnthusiastDiscussion from "./pages/EnthusiastDiscussion"

/* 🔥 NEW PAGES (BOOKING FLOW) */
import GuideList from "./pages/GuideList"
import BookGuide from "./pages/BookGuide"
import UserBookings from "./pages/UserBookings"

/* ================= CREATOR & GUIDE ================= */
import CreatorDashboard from "./pages/CreatorDashboard"
import GuideDashboard from "./pages/GuideDashboard"

/* ================= SHARED ================= */
import Explore from "./pages/Explore"
import VirtualTour from "./pages/VirtualTour"
import Discussion from "./pages/Discussion"
import AdminBookings from "./pages/AdminBookings"

function App() {
  return (
    <BrowserRouter>
      <Routes>

        {/* ================= HOME ================= */}
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* ================= ADMIN ================= */}
        <Route path="/admin" element={<AdminDashboard />} />
        <Route path="/admin-explore" element={<AdminExplore />} />
        <Route path="/admin-tour" element={<AdminTour />} />
        <Route path="/admin-discussion" element={<AdminDiscussion />} />
        <Route path="/approval" element={<ContentApproval />} />
        <Route path="/manage-users" element={<ManageUsers />} />

        {/* ================= ENTHUSIAST ================= */}
        <Route path="/enthusiast" element={<EnthusiastDashboard />} />
        <Route path="/enthusiast-tour" element={<EnthusiastTour />} />
        <Route path="/enthusiast-explore" element={<EnthusiastExplore />} />
        <Route path="/enthusiast-discussion" element={<EnthusiastDiscussion />} />

        {/* 🔥 NEW BOOKING FLOW */}
        <Route path="/guides" element={<GuideList />} />
        <Route path="/book-guide" element={<BookGuide />} />
        <Route path="/my-bookings" element={<UserBookings />} />

        {/* ================= CREATOR & GUIDE ================= */}
        <Route path="/creator" element={<CreatorDashboard />} />
        <Route path="/guide" element={<GuideDashboard />} />

        {/* ================= SHARED ================= */}
        <Route path="/explore" element={<Explore />} />
        <Route path="/tour" element={<VirtualTour />} />
        <Route path="/discussion" element={<Discussion />} />
        <Route path="/admin-bookings" element={<AdminBookings />} />
        


      </Routes>
    </BrowserRouter>
  )
}

export default App