import { useEffect, useState } from 'react';
import { Toaster } from '@/components/ui/toaster';
import { Toaster as Sonner } from '@/components/ui/sonner';
import { TooltipProvider } from '@/components/ui/tooltip';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Preloader from './components/Preloader';
import Home from './pages/Home';
import Projects from './pages/Projects';
import Experience from './pages/Experience';
import NotFound from './pages/NotFound';
import WPContact from './pages/WPContact';

const queryClient = new QueryClient();
function AppRoutes({ isDark, toggleTheme }: { isDark: boolean; toggleTheme: () => void }) {
  return <Routes>
    <Route path="/" element={<Home isDark={isDark} toggleTheme={toggleTheme} />} />
    <Route path="/projects" element={<Projects isDark={isDark} toggleTheme={toggleTheme} />} />
    <Route path="/experience" element={<Experience isDark={isDark} toggleTheme={toggleTheme} />} />
    <Route path="/contact" element={<WPContact />} />
    <Route path="*" element={<NotFound />} />
  </Routes>;
}
const App = () => {
  const [isLoading, setIsLoading] = useState(() => !localStorage.getItem('hasVisited'));
  const [isDark, setIsDark] = useState(false);
  useEffect(() => {
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'dark') {
      setIsDark(true);
      document.documentElement.classList.add('dark');
    }
  }, []);
  const toggleTheme = () => setIsDark(prev => {
    const next = !prev;
    document.documentElement.classList.toggle('dark', next);
    localStorage.setItem('theme', next ? 'dark' : 'light');
    return next;
  });
  const finish = () => { localStorage.setItem('hasVisited', 'true'); setIsLoading(false); };
  return <QueryClientProvider client={queryClient}><TooltipProvider><Toaster /><Sonner />
    {isLoading ? <Preloader onComplete={finish} /> : <BrowserRouter><AppRoutes isDark={isDark} toggleTheme={toggleTheme} /></BrowserRouter>}
  </TooltipProvider></QueryClientProvider>;
};
export default App;
