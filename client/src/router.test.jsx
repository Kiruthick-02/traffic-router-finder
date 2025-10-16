import React from 'react';
import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom';
import { MemoryRouter } from 'react-router-dom';
import AppRouter from './router';
import { AuthContext } from './context/AuthContext';

// Mock the page components
jest.mock('./pages/Home', () => () => <div>Home Page</div>);
jest.mock('./pages/Login', () => () => <div>Login Page</div>);
jest.mock('./pages/Dashboard', () => () => <div>Dashboard Page</div>);

const renderWithRouter = (ui, { route = '/', authState = { user: null, loading: false } } = {}) => {
  return render(
    <AuthContext.Provider value={authState}>
      <MemoryRouter initialEntries={[route]}>
        {ui}
      </MemoryRouter>
    </AuthContext.Provider>
  );
};

describe('App Router', () => {

  test('ROU-U-05: renders the Home page for the root path', () => {
    renderWithRouter(<AppRouter />, { route: '/' });
    expect(screen.getByText('Home Page')).toBeInTheDocument();
    console.log('✅ PASSED: ROU-U-05');
  });
  
  test('ROU-U-01: renders the Login page for the /login path', () => {
    renderWithRouter(<AppRouter />, { route: '/login' });
    expect(screen.getByText('Login Page')).toBeInTheDocument();
    console.log('✅ PASSED: ROU-U-01');
  });

  test('ROU-U-02: redirects a logged-out user from a protected route to the login page', () => {
    renderWithRouter(<AppRouter />, { 
        route: '/dashboard', 
        authState: { user: null, loading: false } 
    });
    expect(screen.getByText('Login Page')).toBeInTheDocument();
    expect(screen.queryByText('Dashboard Page')).not.toBeInTheDocument();
    console.log('✅ PASSED: ROU-U-02');
  });
  
  test('ROU-U-03: allows a logged-in user to access a protected route', () => {
    renderWithRouter(<AppRouter />, {
      route: '/dashboard',
      authState: { user: { id: '123', role: 'user' }, loading: false }
    });
    expect(screen.getByText('Dashboard Page')).toBeInTheDocument();
    expect(screen.queryByText('Login Page')).not.toBeInTheDocument();
    console.log('✅ PASSED: ROU-U-03');
  });

  test('ROU-U-04: renders the Home page for a non-existent route', () => {
    renderWithRouter(<AppRouter />, { route: '/some/bad/route' });
    expect(screen.getByText('Home Page')).toBeInTheDocument();
    console.log('✅ PASSED: ROU-U-04');
  });
});