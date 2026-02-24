const Footer = () => {
  return (
    <footer
      className="py-6 px-4 sm:px-6 lg:px-8 mt-12"
      style={{
        backgroundColor: 'var(--color-surface)',
        borderTop: `var(--border-width) solid var(--color-border)`,
        boxShadow: '0 -2px 8px rgba(0, 255, 65, 0.08)',
      }}
    >
      <div
        className="mx-auto text-center"
        style={{
          maxWidth: 'var(--max-width)',
          color: 'var(--color-text-secondary)',
          fontFamily: 'var(--font-ui)',
          fontSize: '0.75rem',
        }}
      >
        <p>
          [ &copy; {new Date().getFullYear()} MyBlog{' '}
          <span style={{ color: 'var(--color-primary)' }}>█</span> All rights reserved ]
        </p>
      </div>
    </footer>
  );
};

export default Footer;
