import { useLocation } from "react-router-dom";
import { useEffect } from "react";

const NotFound = () => {
  const location = useLocation();

  useEffect(() => {
    document.title = "Page not found — Chad Mortensen";
    console.error(
      "404 Error: User attempted to access non-existent route:",
      location.pathname
    );
  }, [location.pathname]);

  return (
    <main id="main-content" tabIndex={-1} className="min-h-screen flex items-center justify-center bg-surface-secondary">
      <div className="text-center">
        <h1 className="text-4xl font-bold mb-4">404</h1>
        <p className="text-xl text-text-secondary mb-4">Oops! Page not found</p>
        <a href="/" className="text-accent-blue hover:text-text-primary underline">
          Return to Home
        </a>
      </div>
    </main>
  );
};

export default NotFound;
