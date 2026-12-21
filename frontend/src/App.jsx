import { Navigate, Route, Routes } from 'react-router-dom';
import { Layout } from './components/Layout';
import HomePage from './pages/HomePage';
import ServicesPage from './pages/ServicesPage';
import ServiceDetailPage from './pages/ServiceDetailPage';
import SolutionsPage from './pages/SolutionsPage';
import WorkPage from './pages/WorkPage';
import CaseStudyPage from './pages/CaseStudyPage';
import AboutPage from './pages/AboutPage';
import CareersPage from './pages/CareersPage';
import InsightsPage from './pages/InsightsPage';
import InsightDetailPage from './pages/InsightDetailPage';
import ContactPage from './pages/ContactPage';

export default function App() {
  return (
    <Layout>
      <Routes>
        {/* HOME */}
        <Route path="/" element={<HomePage />} />

        {/* SERVICES (exact 11 sitemap child pages) */}
        <Route path="/services" element={<ServicesPage />} />
        <Route path="/services/:slug" element={<ServiceDetailPage />} />

        {/* SOLUTIONS (exact 8 sitemap child views) */}
        <Route path="/solutions" element={<SolutionsPage />} />
        <Route path="/solutions/:slug" element={<SolutionsPage />} />

        {/* WORK (Case Studies & Projects) */}
        <Route path="/work" element={<WorkPage defaultTab="all" />} />
        <Route path="/work/case-studies" element={<WorkPage defaultTab="case-studies" />} />
        <Route path="/work/projects" element={<WorkPage defaultTab="projects" />} />
        <Route path="/work/:slug" element={<CaseStudyPage />} />

        {/* ABOUT (Company, Leadership, Our Approach, Careers) */}
        <Route path="/about" element={<AboutPage section="company" />} />
        <Route path="/about/company" element={<AboutPage section="company" />} />
        <Route path="/about/leadership" element={<AboutPage section="leadership" />} />
        <Route path="/about/our-approach" element={<AboutPage section="our-approach" />} />
        <Route path="/about/careers" element={<CareersPage />} />
        <Route path="/leadership" element={<AboutPage section="leadership" />} />
        <Route path="/careers" element={<CareersPage />} />

        {/* INSIGHTS (Articles, Technology, Business, Case Studies) */}
        <Route path="/insights" element={<InsightsPage defaultCategory="All" />} />
        <Route path="/insights/articles" element={<InsightsPage defaultCategory="Articles" />} />
        <Route path="/insights/technology" element={<InsightsPage defaultCategory="Technology" />} />
        <Route path="/insights/business" element={<InsightsPage defaultCategory="Business" />} />
        <Route path="/insights/case-studies" element={<InsightsPage defaultCategory="Case Studies" />} />
        <Route path="/insights/:slug" element={<InsightDetailPage />} />

        {/* CONTACT (Start a Project & General Enquiry) */}
        <Route path="/contact" element={<ContactPage defaultMode="project" />} />
        <Route path="/contact/start-a-project" element={<ContactPage defaultMode="project" />} />
        <Route path="/contact/general-enquiry" element={<ContactPage defaultMode="enquiry" />} />

        {/* Fallback */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Layout>
  );
}
