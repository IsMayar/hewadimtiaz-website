import CompanyProfilePage from '@/features/about/CompanyProfilePage'
import RegistrationDetailPage from '@/features/certifications/RegistrationDetailPage'
import { createBrowserRouter } from 'react-router-dom'
import RootLayout from '@/layouts/RootLayout'
import HomePage from '@/features/home/HomePage'
import AboutPage from '@/features/about/AboutPage'
import ServiceDetailPage from '@/features/services/ServiceDetailPage'
import ProjectDetailPage from '@/features/projects/ProjectDetailPage'
import ServicesPage from '@/features/services/ServicesPage'
import ProjectsPage from '@/features/projects/ProjectsPage'
import CertificationsPage from '@/features/certifications/CertificationsPage'
import GalleryPage from '@/features/gallery/GalleryPage'
import ContactPage from '@/features/contact/ContactPage'
import PrivacyPage from '@/pages/PrivacyPage'
import NotFoundPage from '@/pages/NotFoundPage'

export const router = createBrowserRouter([
  {
    element: <RootLayout />,
    children: [
      { index: true, element: <HomePage /> },
      { path: 'about', element: <AboutPage /> },
      { path: 'company-profile', element: <CompanyProfilePage /> },
      { path: 'services', element: <ServicesPage /> },
      { path: 'services/:slug', element: <ServiceDetailPage /> },
      { path: 'projects', element: <ProjectsPage /> },
      { path: 'projects/:slug', element: <ProjectDetailPage /> },
      { path: 'certifications', element: <CertificationsPage /> },
      { path: 'certifications/:id', element: <RegistrationDetailPage /> },
      { path: 'gallery', element: <GalleryPage /> },
      { path: 'contact', element: <ContactPage /> },
      { path: 'privacy-policy', element: <PrivacyPage /> },
      { path: '*', element: <NotFoundPage /> },
    ],
  },
])
