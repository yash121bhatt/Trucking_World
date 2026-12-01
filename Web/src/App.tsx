import { Routes, Route, Navigate, useParams } from "react-router-dom";
import { useEffect } from "react";
import { useTranslation } from "react-i18next";
import LocaleLayout from "./layouts/LocaleLayout";
import Home from "./pages/Home";
import About from "./pages/About";
import Events from "./pages/Events";
import EventDetail from "./pages/EventDetail";
import EventRegister from "./pages/EventRegister";
import Careers from "./pages/Careers";
import CareerDetail from "./pages/CareerDetail";
import CareerApply from "./pages/CareerApply";
import Contact from "./pages/Contact";
import Join from "./pages/Join";
import Impact from "./pages/Impact";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import Store from "./pages/Store";
import ProductDetail from "./pages/ProductDetail";
import Cart from "./pages/Cart";
import Checkout from "./pages/Checkout";
import Partners from "./pages/Partners";
import Sponsorship from "./pages/Sponsorship";
import Newsletter from "./pages/Newsletter";
import Admin from "./pages/Admin";
import NotFound from "./pages/NotFound";

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/en" replace />} />
      <Route path="/:locale" element={<LocaleLayout />}>
        <Route index element={<Home />} />
        <Route path="about" element={<About />} />
        <Route path="events" element={<Events />} />
        <Route path="events/:slug" element={<EventDetail />} />
        <Route path="events/:slug/register" element={<EventRegister />} />
        <Route path="careers" element={<Careers />} />
        <Route path="careers/:slug" element={<CareerDetail />} />
        <Route path="careers/:slug/apply" element={<CareerApply />} />
        <Route path="contact" element={<Contact />} />
        <Route path="join" element={<Join />} />
        <Route path="membership" element={<Join />} />
        <Route path="impact" element={<Impact />} />
        <Route path="login" element={<Login />} />
        <Route path="register" element={<Register />} />
        <Route path="dashboard" element={<Dashboard />} />
        <Route path="store" element={<Store />} />
        <Route path="store/:slug" element={<ProductDetail />} />
        <Route path="cart" element={<Cart />} />
        <Route path="checkout" element={<Checkout />} />
        <Route path="partners" element={<Partners />} />
        <Route path="corporate-partners" element={<Partners />} />
        <Route path="sponsorship" element={<Sponsorship />} />
        <Route path="newsletter" element={<Newsletter />} />
        <Route path="admin" element={<Admin />} />
        <Route path="*" element={<NotFound />} />
      </Route>
      <Route path="*" element={<Navigate to="/en" replace />} />
    </Routes>
  );
}
