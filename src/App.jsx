import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

// Import all pages
import Home from "./pages/Home";
import About from "./pages/about/AboutPage";
import Login from "./pages/Auth/login/LoginPage";
import Register from "./pages/Register/Register";

import Companies from "./pages/Companies/Companies/CompaniesPage";
import CompaniesLoading from "./pages/Companies/companies/Loading";
import CompaniesDetail from "./pages/CompaniesDetail";

import CompanyDashboard from "./pages/Companydashboard/CompanyDashboard";
import CompanyRegister from "./pages/CompanyRegister/CompanyRegister";

import JobsPage from "./pages/Jobs/JobsPage";
import JobDetailPage from "./pages/Jobs/[id]/JobDetailPage";
import JobLoading from "./pages/Jobs/[id]/Loading";

import ProfilePage from "./pages/Profile/ProfilePage";
import ProfileLoading from "./pages/Profile/Loading";

import RegisterLoading from "./pages/Register/Loading";
import Loading from "./pages/Loading";

import Navigation from "./pages/Components/Navigation";

export default function App() {
  return (
    <Router>
      <Navigation />
      <Routes>
        {/* Home */}
        <Route path="/" element={<Home />} />
        <Route path="/loading" element={<Loading />} />

        {/* About */}
        <Route path="/about" element={<About />} />

        {/* Auth */}
        <Route path="/auth/login" element={<Login />} />

        {/* Register */}
        <Route path="/register" element={<Register />} />
        <Route path="/register/loading" element={<RegisterLoading />} />

        {/* Companies */}
        <Route path="/companies/:id" element={<Companies />} />
        <Route path="/companies/loading" element={<CompaniesLoading />} />
        <Route path="/companies/detail" element={<CompaniesDetail />} />

        {/* Company Dashboard & Register */}
        <Route path="/companydashboard" element={<CompanyDashboard />} />
        <Route path="/companyregister" element={<CompanyRegister />} />

        {/* Jobs */}
        <Route path="/jobs" element={<JobsPage />} />
        <Route path="/jobs/:id" element={<JobDetailPage />} />
        <Route path="/jobs/loading" element={<JobLoading />} />

        {/* Profile */}
        <Route path="/profile" element={<ProfilePage />} />
        <Route path="/profile/loading" element={<ProfileLoading />} />
      </Routes>
    </Router>
  );
}

