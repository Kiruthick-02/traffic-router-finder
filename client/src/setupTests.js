// src/setupTests.js

// This imports the necessary jest-dom matchers like .toBeInTheDocument()
import '@testing-library/jest-dom';

// --- THIS IS THE CRITICAL FIX ---
// This block mocks the entire axios library for ALL test files.
// Any time any component or utility tries to import 'axios',
// it will get this mock version instead of the real one.
jest.mock('axios', () => ({
  // We mock the .create() method because our api.js utility uses it.
  create: jest.fn(() => ({
    // The created instance must have defaults and interceptors properties.
    defaults: { headers: { common: {} } },
    interceptors: {
      response: { use: jest.fn() },
    },
    // We also mock the HTTP methods we use in our app.
    get: jest.fn(),
    post: jest.fn(),
  })),
  // Also mock the direct methods in case they are used elsewhere.
  get: jest.fn(),
  post: jest.fn(),
}));