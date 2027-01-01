import { render, screen } from '@testing-library/react';
import Introduction from './introduction';

test('exposes the full sentence to assistive tech', () => {
  render(<Introduction />);
  expect(
    screen.getByText(/^A Nashville, TN based Head of UI\. .*Advocate\./)
  ).toBeInTheDocument();
  expect(screen.getAllByRole('heading', { level: 2 })).toHaveLength(1);
});

test('renders every role plus a repeated first in an aria-hidden window', () => {
  const { container } = render(<Introduction />);
  const hidden = container.querySelector('[aria-hidden="true"]');
  const items = hidden.querySelectorAll('span span span span');
  expect(items.length).toBeGreaterThan(2);
  expect(items[items.length - 1].textContent).toBe(items[0].textContent);
  expect(screen.getAllByText('Head of UI.')).toHaveLength(2);
});
