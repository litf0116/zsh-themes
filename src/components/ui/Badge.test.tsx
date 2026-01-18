import { render, screen } from '@testing-library/react';
import { Badge } from '@/components/ui/Badge';

describe('Badge', () => {
  it('renders children correctly', () => {
    render(<Badge>Badge Text</Badge>);
    expect(screen.getByText('Badge Text')).toBeInTheDocument();
  });

  it('applies variant classes', () => {
    const { container: defaultContainer } = render(<Badge variant="default">Default</Badge>);
    expect(defaultContainer.firstChild).toHaveClass('bg-gray-100');

    const { container: successContainer } = render(<Badge variant="success">Success</Badge>);
    expect(successContainer.firstChild).toHaveClass('bg-green-100');

    const { container: warningContainer } = render(<Badge variant="warning">Warning</Badge>);
    expect(warningContainer.firstChild).toHaveClass('bg-yellow-100');

    const { container: errorContainer } = render(<Badge variant="error">Error</Badge>);
    expect(errorContainer.firstChild).toHaveClass('bg-red-100');

    const { container: infoContainer } = render(<Badge variant="info">Info</Badge>);
    expect(infoContainer.firstChild).toHaveClass('bg-blue-100');
  });

  it('applies size classes', () => {
    const { container: smContainer } = render(<Badge size="sm">Small</Badge>);
    expect(smContainer.firstChild).toHaveClass('text-xs');

    const { container: mdContainer } = render(<Badge size="md">Medium</Badge>);
    expect(mdContainer.firstChild).toHaveClass('text-sm');
  });

  it('applies custom className', () => {
    const { container } = render(<Badge className="custom-class">Custom</Badge>);
    expect(container.firstChild).toHaveClass('custom-class');
  });
});
