const Footer = () => {
  return (
    <footer className="border-t py-4 px-8 mt-8">
      <div className="container mx-auto text-center text-gray-600">
        <p>&copy; {new Date().getFullYear()} MyBlog. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;
