import { useContext } from 'react';
// Import the actual context object we created in the other file.
import { AuthContext } from '../context/AuthContext';

/**
 * A custom hook to provide access to the authentication context.
 * It simplifies consuming the context and includes an error check.
 */
const useAuth = () => {
  // `useContext` subscribes the component to context changes.
  const context = useContext(AuthContext);

  // This is a developer-friendly guardrail. If you ever try to use this hook
  // outside of a component wrapped by AuthProvider, it will throw a clear error.
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }

  // Return the entire value object from the provider: { user, loading, error, login, logout }
  return context;
};

export default useAuth;