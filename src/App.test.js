import { render, screen } from '@testing-library/react';
import App from './App';

test('renders Lab Week 10 heading', () => {
  render(<App />);
  const heading = screen.getByText(/Lab Week 10 – React Data Entry Form/i);
  expect(heading).toBeInTheDocument();
});
