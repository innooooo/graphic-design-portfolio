const Footer = () => {
  return (
    <footer className="py-12 border-t border-border">
      <div className="content-container flex flex-col md:flex-row justify-between items-center gap-6">
        <div>
          <p className="font-display text-lg font-semibold">Innocent Koge</p>
          <p className="font-body text-xs text-muted-foreground mt-1">Design that speaks before you do.</p>
        </div>
        <p className="font-body text-xs text-muted-foreground">
          © 2026 Innocent Koge. All rights reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
