import React from 'react';
import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import '@testing-library/jest-dom';
import { MemoryRouter } from 'react-router-dom';
import { AuthProvider } from '../context/AuthContext';
import Register from './Register';
import api from '../utils/api'; // Use the same api instance as the component

// Mock the entire api utility module. This is the correct way to mock.
jest.mock('../utils/api', () => ({
  __esModule: true, // This is needed for ES Modules compatibility
  default: {
    // We provide a mock function for the 'post' method that our component calls
    post: jest.fn(),
  },
}));

// Mock react-router-dom to control navigation and prevent errors with <Link>
const mockedNavigate = jest.fn();
jest.mock('react-router-dom', () => ({
  ...jest.requireActual('react-router-dom'),
  useNavigate: () => mockedNavigate,
  // Provide a simple mock for the <Link> component to prevent errors
  Link: (props) => <a {...props} href={props.to}>{props.children}</a>,
}));

// A helper function to render the component wrapped in necessary providers
const renderComponent = () => {
  render(
    <MemoryRouter>
      <AuthProvider>
        <Register />
      </AuthProvider>
    </MemoryRouter>
  );
};

describe('Register Component', () => {
  // Clear all mocks before each test to ensure a clean slate
  beforeEach(() => {
    jest.clearAllMocks();
  });

  test('REG-V-01: renders registration form with all fields', () => {
    renderComponent();
    expect(screen.getByLabelText(/Username/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/Email Address/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/Password/i)).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /Create Account/i })).toBeInTheDocument();
    console.log('✅ PASSED: REG-V-01');
  });

  test('REG-V-02: shows UI validation errors for empty fields on submit', async () => {
    renderComponent();
    await userEvent.click(screen.getByRole('button', { name: /Create Account/i }));
    
    expect(await screen.findByText('Username is required')).toBeInTheDocument();
    expect(screen.getByText('Email is required')).toBeInTheDocument();
    // Check that our mocked api.post was NOT called
    expect(api.post).not.toHaveBeenCalled();
    console.log('✅ PASSED: REG-V-02');
  });

  test('REG-V-03: shows UI validation error for a weak password', async () => {
    renderComponent();
    await userEvent.type(screen.getByLabelText(/Password/i), 'pass');
    await userEvent.click(screen.getByRole('button', { name: /Create Account/i }));

    expect(await screen.findByText('Password must be at least 8 characters')).toBeInTheDocument();
    // Check that our mocked api.post was NOT called
    expect(api.post).not.toHaveBeenCalled();
    console.log('✅ PASSED: REG-V-03');
  });
  
  test('REG-V-04: displays a success message on successful registration', async () => {
    // Cast the mock for clarity and tell it to return a success response
    const mockedApiPost = api.post;
    mockedApiPost.mockResolvedValueOnce({ data: { message: 'User registered successfully!' } });
    
    renderComponent();
    
    await userEvent.type(screen.getByLabelText(/Username/i), 'testuser');
    await userEvent.type(screen.getByLabelText(/Email Address/i), 'test@example.com');
    await userEvent.type(screen.getByLabelText(/Password/i), 'password123');
    await userEvent.click(screen.getByRole('button', { name: /Create Account/i }));

    // Assert that the success message appears
    expect(await screen.findByText('User registered successfully!')).toBeInTheDocument();
    // Assert that the API was called with the correct data
    expect(mockedApiPost).toHaveBeenCalledWith('/auth/register', {
      username: 'testuser',
      email: 'test@example.com',
      password: 'password123',
    });
    console.log('✅ PASSED: REG-V-04');
  });

  test('REG-V-05: displays an error message if user already exists', async () => {
    const mockedApiPost = api.post;
    // Tell the mock to return a failure response
    mockedApiPost.mockRejectedValueOnce({ response: { data: { message: 'User with this email or username already exists.' } } });

    renderComponent();
    
    await userEvent.type(screen.getByLabelText(/Username/i), 'existinguser');
    await userEvent.type(screen.getByLabelText(/Email Address/i), 'existing@example.com');
    await userEvent.type(screen.getByLabelText(/Password/i), 'password123');
    await userEvent.click(screen.getByRole('button', { name: /Create Account/i }));

    // Assert that the error message from the mocked response appears
    expect(await screen.findByText('User with this email or username already exists.')).toBeInTheDocument();
    console.log('✅ PASSED: REG-V-05');
  });
});