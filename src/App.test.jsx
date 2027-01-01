import { render, screen } from '@testing-library/react';
import App from './App';

test('renders the introduction headline', () => {
  render(<App />);
  expect(screen.getAllByText(/who is joel shaw/i).length).toBeGreaterThan(0);
});
