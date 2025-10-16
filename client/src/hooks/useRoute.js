import { useContext } from 'react';
// --- THE FIX IS HERE ---
// We import RouteContext as a named import by using curly braces.
import { RouteContext } from '../context/RouteContext';

const useRoute = () => {
  const context = useContext(RouteContext);
  if (context === undefined) {
    throw new Error('useRoute must be used within a RouteProvider');
  }
  return context;
};

export default useRoute;