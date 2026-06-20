import { useEffect, useState } from "react";
import HomePage from "./pages/HomePage";
import TeamPage from "./pages/TeamPage";
import ContactPage from "./pages/ContactPage";
import PageShell from "./components/layout/PageShell";

function App() {
  const [route, setRoute] = useState(window.location.hash || "#/");

  useEffect(() => {
    const handleRouteChange = () => {
      const nextRoute = window.location.hash || "#/";
      setRoute(nextRoute);
    };

    window.addEventListener("hashchange", handleRouteChange);

    return () => {
      window.removeEventListener("hashchange", handleRouteChange);
    };
  }, []);

  useEffect(() => {
    const sectionRoutes = {
      "#/services": "services",
      "#/process": "process",
      "#/case-studies": "case-studies",
      "#/faq": "faq",
    };

    const sectionId = sectionRoutes[route];

    if (sectionId) {
      setTimeout(() => {
        document
          .getElementById(sectionId)
          ?.scrollIntoView({ behavior: "smooth" });
      }, 50);
      return;
    }

    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [route]);

  const renderPage = () => {
    if (route === "#/team") return <TeamPage />;
    if (route === "#/contact") return <ContactPage />;

    return <HomePage />;
  };

  return <PageShell>{renderPage()}</PageShell>;
}

export default App;
