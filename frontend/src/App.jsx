import { Navigate, Route, Routes } from 'react-router-dom';
import { Layout } from './components/Layout';
import HomePage from './pages/HomePage';
import ServicesPage from './pages/ServicesPage';
import ServiceDetailPage from './pages/ServiceDetailPage';
import WorkPage from './pages/WorkPage';
import CaseStudyPage from './pages/CaseStudyPage';
import AboutPage from './pages/AboutPage';
import ContactPage from './pages/ContactPage';
import ShowcaseSitePage from './pages/showcase/ShowcaseSitePage';

export default function App() {
  return (
    <Routes>
      {/* Standalone interactive showcase websites (no mKavs chrome) */}
      <Route path="/preview/:slug" element={<ShowcaseSitePage />} />

      {/* Main mKavs site */}
      <Route
        path="*"
        element={
          <Layout>
            <Routes>
              {/* HOME */}
              <Route path="/" element={<HomePage />} />

              {/* SERVICES (exact 11 sitemap child pages) */}
              <Route path="/services" element={<ServicesPage />} />
              <Route path="/services/:slug" element={<ServiceDetailPage />} />

              {/* WORK (Case Studies & Projects) */}
              <Route path="/work" element={<WorkPage defaultTab="all" />} />
              <Route path="/work/case-studies" element={<WorkPage defaultTab="case-studies" />} />
              <Route path="/work/projects" element={<WorkPage defaultTab="projects" />} />
              <Route path="/work/:slug" element={<CaseStudyPage />} />

              {/* ABOUT (Company, Leadership, Our Approach) */}
              <Route path="/about" element={<AboutPage section="company" />} />
              <Route path="/about/company" element={<AboutPage section="company" />} />
              <Route path="/about/leadership" element={<AboutPage section="leadership" />} />
              <Route path="/about/our-approach" element={<AboutPage section="our-approach" />} />
              <Route path="/leadership" element={<AboutPage section="leadership" />} />

              {/* CONTACT (Start a Project & General Enquiry) */}
              <Route path="/contact" element={<ContactPage defaultMode="project" />} />
              <Route path="/contact/start-a-project" element={<ContactPage defaultMode="project" />} />
              <Route path="/contact/general-enquiry" element={<ContactPage defaultMode="enquiry" />} />

              {/* Fallback */}
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </Layout>
        }
      />
    </Routes>
  );
}
