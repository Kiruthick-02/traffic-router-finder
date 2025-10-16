import React from 'react';
import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import '@testing-library/jest-dom';
import { MemoryRouter } from 'react-router-dom';
import Login from './Login';
import useAuth from '../hooks/useAuth';

// Mock the custom hook
jest.mock('../hooks/useAuth');

const mockedNavigate = jest.fn();
jest.mock('react-router-dom', () => ({
  ...jest.requireActual('react-router-dom'),
  useNavigate: () => mockedNavigate,
  Link: (props) => <a {...props} href={props.to}>{props.children}</a>,
}));

const renderComponent = () => {
  render(
    <MemoryRouter>
      <Login />
    </MemoryRouter>
  );
};

describe('Login Component', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  test('LOG-V-01: renders the login form correctly', () => {
    useAuth.mockReturnValue({ login: jest.fn(), error: null, loading: false });
    renderComponent();
    expect(screen.getByLabelText(/Email Address/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/Password/i)).toBeInTheDocument();
    console.log('✅ PASSED: LOG-V-01');
  });

  test('LOG-V-02: navigates to /dashboard on successful login', async () => {
    const mockLogin = jest.fn().mockResolvedValue(true);
    useAuth.mockReturnValue({ login: mockLogin, error: null, loading: false });
    
    renderComponent();
    
    await userEvent.type(screen.getByLabelText(/Email Address/i), 'test@example.com');
    await userEvent.type(screen.getByLabelText(/Password/i), 'password123');
    await userEvent.click(screen.getByRole('button', { name: /Sign In/i }));

    await waitFor(() => {
      expect(mockLogin).toHaveBeenCalledWith({ email: 'test@example.com', password: 'password123' });
    });
    await waitFor(() => {
      expect(mockedNavigate).toHaveBeenCalledWith('/dashboard');
    });
    console.log('✅ PASSED: LOG-V-02');
  });

  test('LOG-V-03: shows an error message on failed login', async () => {
    const mockLogin = jest.fn().mockResolvedValue(false);
    useAuth.mockReturnValue({ login: mockLogin, error: 'Invalid email or password.', loading: false });
    
    renderComponent();
    
    await userEvent.type(screen.getByLabelText(/Email Address/i), 'test@example.com');
    await userEvent.click(screen.getByRole('button', { name: /Sign In/i }));

    expect(await screen.findByText('Invalid email or password.')).toBeInTheDocument();
    expect(mockedNavigate).not.toHaveBeenCalled();
    console.log('✅ PASSED: LOG-V-03');
  });
});