import { Routes, Route } from "react-router";
import { Header } from "./components/layout/Header";
import { Hero } from "./components/landing/Hero";
import { ModuleSection } from "./components/landing/ModuleSection";
import { parts } from "./data/modules";
import { Footer } from "./components/layout/Footer";

function App() {
  // the home page, stored in a variable to keep the routes readable
  const home = (
    <>
      <Hero />
      <div className="container" id="path">
        <hr className="divider" />
        {parts.map((part) => (
          <ModuleSection key={part.id} id={part.id} title={part.title} />
        ))}
      </div>
    </>
  );

  return (
    <>
      <Header />
      <Routes>
        <Route path="/" element={home} />
        <Route
          path="/modules/:slug"
          element={<p className="container">Module page coming soon</p>}
        />
        <Route
          path="/signin"
          element={<p className="container">Sign in coming soon</p>}
        />
        <Route
          path="/glossary"
          element={<p className="container">Glossary coming soon</p>}
        />
      </Routes>
      <Footer/>
    </>
  );
}

export default App;
