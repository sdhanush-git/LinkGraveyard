import { Link } from "react-router-dom";

const Header = () => {
  return (
    <header className="sticky top-0 z-50 border-b border-gray-100 bg-white/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:px-6">
        {/* Logo */}
        <Link
          to="/"
          className="text-[17px] font-semibold tracking-[-0.02em] text-gray-900 transition-opacity duration-200 hover:opacity-70"
        >
          Link<span className="text-violet-600">Graveyard</span>
        </Link>

        {/* Navigation */}
        <nav className="flex items-center gap-7 sm:gap-8">
          <Link
            to="/saved-links"
            className="text-sm font-medium text-gray-500 transition-colors duration-200 hover:text-gray-900"
          >
            Saved Links
          </Link>
        </nav>
      </div>
    </header>
  );
};

export default Header;
