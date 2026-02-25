import { createBrowserRouter } from "react-router-dom";
import PublicLayout from "../layouts/PublicLayout";

import Home from "../pages/public/Home";
import About from "../pages/public/About";
import Contact from "../pages/public/Contact";
import FAQ from "../pages/public/FAQ";
import BlogList from "../pages/public/BlogList";
import BlogDetail from "../pages/public/BlogDetail";
import Destinations from "../pages/public/Destinations";
import DestinationDetail from "../pages/public/DestinationDetail";
import Terms from "../pages/public/Terms";
import Privacy from "../pages/public/Privacy";

import AuthLayout from "../layouts/AuthLayout";
import Login from "../pages/auth/Login";
import Register from "../pages/auth/Register";
import ForgotPassword from "../pages/auth/ForgotPassword";

// import SupportLayout from "../layouts/SupportLayout";
// import SupportHome from "../pages/support/SupportHome";
// import SupportTopic from "../pages/support/SupportTopic";
// import SupportArticle from "../pages/support/SupportArticle";
// import SupportTicket from "../pages/support/SupportTicket";

// import RequireAuth from "../components/auth/RequireAuth";
// import AccountLayout from "../layouts/AccountLayout";
// import AccountOverview from "../pages/account/AccountOverview";
// import MyBookings from "../pages/account/MyBookings";
// import Wishlist from "../pages/account/Wishlist";
// import Profile from "../pages/account/Profile";
// import Security from "../pages/account/Security";

// import RequireAdmin from "../components/auth/RequireAdmin";
// import AdminLayout from "../layouts/AdminLayout";

// import AdminDashboard from "../pages/admin/AdminDashboard";
// import AdminBookings from "../pages/admin/AdminBookings";
// import AdminListings from "../pages/admin/AdminListings";
// import AdminUsers from "../pages/admin/AdminUsers";
// import AdminPromotions from "../pages/admin/AdminPromotions";
// import AdminSettings from "../pages/admin/AdminSettings";

// import ExploreLayout from "../layouts/ExploreLayout";
// import ExploreResults from "../pages/explore/ExploreResults";

// import DetailLayout from "../layouts/DetailLayout";
// import HotelDetail from "../pages/detail/HotelDetail";
// import TourDetail from "../pages/detail/TourDetail";

// import CheckoutLayout from "../layouts/CheckoutLayout";
// import BookingSelect from "../pages/booking/BookingSelect";
// import BookingDetails from "../pages/booking/BookingDetails";
// import BookingPayment from "../pages/booking/BookingPayment";
// import BookingConfirm from "../pages/booking/BookingConfirm";

export const router = createBrowserRouter([
  {
    element: <PublicLayout />,
    children: [
      { path: "/", element: <Home /> },
      { path: "/about", element: <About /> },
      { path: "/contact", element: <Contact /> },
      { path: "/faq", element: <FAQ /> },

      { path: "/blog", element: <BlogList /> },
      { path: "/blog/:slug", element: <BlogDetail /> },

      { path: "/destinations", element: <Destinations /> },
      { path: "/destinations/:id", element: <DestinationDetail /> },

      { path: "/terms", element: <Terms /> },
      { path: "/privacy", element: <Privacy /> },
    ],
  },
  {
    element: <AuthLayout />,
    children: [
      { path: "/login", element: <Login /> },
      { path: "/register", element: <Register /> },
      { path: "/forgot-password", element: <ForgotPassword /> },
    ],
  },
//   {
//     element: <SupportLayout />,
//     children: [
//       { path: "/support", element: <SupportHome /> },
//       { path: "/support/ticket", element: <SupportTicket /> },
//       { path: "/support/article/:slug", element: <SupportArticle /> },
//       { path: "/support/:topic", element: <SupportTopic /> },
//     ],
//   },
//   {
//   element: (
//     <RequireAuth>
//       <AccountLayout />
//     </RequireAuth>
//   ),
//   children: [
//     { path: "/account", element: <AccountOverview /> },
//     { path: "/account/bookings", element: <MyBookings /> },
//     { path: "/account/wishlist", element: <Wishlist /> },
//     { path: "/account/profile", element: <Profile /> },
//     { path: "/account/security", element: <Security /> },
//   ],
//   },
//   {
//   element: (
//     <RequireAdmin>
//       <AdminLayout />
//     </RequireAdmin>
//   ),
//   children: [
//     { path: "/admin", element: <AdminDashboard /> },
//     { path: "/admin/bookings", element: <AdminBookings /> },
//     { path: "/admin/listings", element: <AdminListings /> },
//     { path: "/admin/users", element: <AdminUsers /> },
//     { path: "/admin/promotions", element: <AdminPromotions /> },
//     { path: "/admin/settings", element: <AdminSettings /> },
//   ],
//   },
//   {
//   element: <ExploreLayout />,
//   children: [
//     { path: "/search", element: <ExploreResults /> },
//     { path: "/hotels", element: <ExploreResults /> },
//     { path: "/tours", element: <ExploreResults /> },
//   ],
//   },
//   {
//   element: <DetailLayout />,
//   children: [
//     { path: "/hotels/:id", element: <HotelDetail /> },
//     { path: "/tours/:id", element: <TourDetail /> },
//   ],
//   },
//   {
//     element: (
//       <RequireAuth>
//         <CheckoutLayout />
//       </RequireAuth>
//     ),
//     children: [
//       { path: "/booking/select", element: <BookingSelect /> },
//       { path: "/booking/details", element: <BookingDetails /> },
//       { path: "/booking/payment", element: <BookingPayment /> },
//       { path: "/booking/confirm", element: <BookingConfirm /> },
//     ],
//   },
]);