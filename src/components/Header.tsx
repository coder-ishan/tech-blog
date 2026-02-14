import Link from 'next/link';

const Header = () => {
  return (
    <header className="border-b py-4 px-8">
      <div className="container mx-auto flex justify-between items-center">
        <Link href="/" className="text-2xl font-bold">
          MyBlog
        </Link>
        <nav className="flex items-center gap-4">
          <Link href="/about" className="hover:underline">
            About
          </Link>
        </nav>
      </div>
    </header>
  );
};

export default Header;
