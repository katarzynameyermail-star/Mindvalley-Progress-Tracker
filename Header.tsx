import { ArrowLeft, Menu } from 'lucide-react';
import { useNavigate } from 'react-router';

interface HeaderProps {
  showBack?: boolean;
}

export function Header({ showBack = true }: HeaderProps) {
  const navigate = useNavigate();

  return (
    <header className="flex items-center justify-between px-4 py-4 bg-white">
      <button
        onClick={() => navigate(-1)}
        className="p-2 -ml-2"
        style={{ visibility: showBack ? 'visible' : 'hidden' }}
      >
        <ArrowLeft className="w-6 h-6" />
      </button>
      <h1 className="text-xl tracking-wider">WILDFIT</h1>
      <button className="p-2 -mr-2">
        <Menu className="w-6 h-6" />
      </button>
    </header>
  );
}
