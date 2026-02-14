const Footer = () => {
  return (
    <footer
      className="py-6 px-8 mt-12"
      style={{
        backgroundColor: 'var(--color-surface)',
        borderTop: `var(--border-width) solid var(--color-border)`,
      }}
    >
      <div
        className="container mx-auto text-center"
        style={{
          maxWidth: 'var(--max-width)',
          color: 'var(--color-text-secondary)',
          fontFamily: 'var(--font-ui)',
          fontSize: '0.875rem',
        }}
      >
        <p>&copy; {new Date().getFullYear()} MyBlog. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;
