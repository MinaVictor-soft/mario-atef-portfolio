import { useEffect } from "react";
import { usePath, href } from "./lib/router";
import { Header } from "./components/Header";
import { Footer } from "./components/Footer";
import { Home } from "./pages/Home";
import { Work } from "./pages/Work";
import { ProjectPage } from "./pages/Project";
import { About } from "./pages/About";
import { Contact } from "./pages/Contact";

function Page({ path }: { path: string }) {
  if (path === "/") return <Home />;
  if (path === "/work") return <Work />;
  if (path.startsWith("/work/")) return <ProjectPage slug={path.slice("/work/".length)} />;
  if (path === "/about") return <About />;
  if (path === "/contact") return <Contact />;
  return (
    <section className="wrap not-found">
      <h1 className="page-title">Page not found</h1>
      <a className="btn btn--solid" href={href("/")}>Back home</a>
    </section>
  );
}

export default function App() {
  const path = usePath();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [path]);

  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <Header />
      <main id="main" key={path} className="page">
        <Page path={path} />
      </main>
      <Footer />
    </>
  );
}
