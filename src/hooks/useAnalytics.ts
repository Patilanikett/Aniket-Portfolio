import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
export const useAnalytics = () => {
  const location = useLocation();
  useEffect(() => { document.title = `Aniket Patil | ${location.pathname === '/' ? 'Portfolio' : location.pathname.slice(1)}`; }, [location.pathname]);
};
export default useAnalytics;
