import { useLocation } from "react-router-dom";
import { useEffect } from "react";
import { usePageTitle } from "@/hooks/usePageTitle";
import { useNoindex } from "@/hooks/useNoindex";
import { BusinessLine } from "@/components/layout/BusinessLine";

const NotFound = () => {
  const location = useLocation();
  usePageTitle("Page not found | NextDeveloper");
  useNoindex();

  useEffect(() => {
    console.error("404 Error: User attempted to access non-existent route:", location.pathname);
  }, [location.pathname]);

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-muted px-4">
      <div className="text-center">
        <h1 className="mb-4 text-4xl font-bold">404</h1>
        <p className="mb-4 text-xl text-muted-foreground">Oops! Page not found</p>
        <a href="/" className="text-primary underline hover:text-primary/90">
          Return to Home
        </a>
      </div>
      <BusinessLine className="mt-8 max-w-md text-center text-xs" />
    </div>
  );
};

export default NotFound;
