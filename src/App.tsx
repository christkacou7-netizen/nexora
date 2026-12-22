import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { useEffect } from 'react';
import { LangProvider } from '@/context/LanguageContext';
import { AuthProvider } from '@/context/AuthContext';
import ProtectedRoute from '@/components/auth/ProtectedRoute';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import Home from '@/pages/Home';
import Marketplace from '@/pages/Marketplace';
import AgentDetail from '@/pages/AgentDetail';
import Categories from '@/pages/Categories';
import Library from '@/pages/Library';
import TemplateDetail from '@/pages/TemplateDetail';
import About from '@/pages/About';
import Contact from '@/pages/Contact';
import Login from '@/pages/Login';
import Signup from '@/pages/Signup';
import ResetPassword from '@/pages/ResetPassword';
import UpdatePassword from '@/pages/UpdatePassword';
import Profile from '@/pages/Profile';
import ClientLayout from '@/pages/client/ClientLayout';
import ClientDashboard from '@/pages/client/ClientDashboard';
import MyAgents from '@/pages/client/MyAgents';
import Subscription from '@/pages/client/Subscription';
import AdminSpace from '@/pages/AdminSpace';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

export default function App() {
  return (
    <LangProvider>
      <AuthProvider>
        <BrowserRouter>
        <ScrollToTop />
        <div className="flex min-h-screen flex-col">
          <Navbar />
          <main className="flex-1">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/marketplace" element={<Marketplace />} />
              <Route path="/agents/:id" element={<AgentDetail />} />
              <Route path="/categories" element={<Categories />} />
              <Route path="/library" element={<Library />} />
              <Route path="/bibliotheque/:id" element={<TemplateDetail />} />
              <Route path="/about" element={<About />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="/login" element={<Login />} />
              <Route path="/signup" element={<Signup />} />
              <Route path="/reset-password" element={<ResetPassword />} />
              <Route path="/update-password" element={<UpdatePassword />} />
              <Route path="/profil" element={<ProtectedRoute><Profile /></ProtectedRoute>} />
              <Route path="/espace-client" element={<ClientLayout />}>
                <Route index element={<ClientDashboard />} />
                <Route path="agents" element={<MyAgents />} />
                <Route path="abonnement" element={<Subscription />} />
              </Route>
              <Route path="/espace-admin" element={<ProtectedRoute><AdminSpace /></ProtectedRoute>} />
              <Route path="*" element={<Home />} />
            </Routes>
          </main>
          <Footer />
        </div>
        </BrowserRouter>
      </AuthProvider>
    </LangProvider>
  );
}
