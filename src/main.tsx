import { DoableEditorial } from "./pages/DoableEditorial";
import { AiMendCase } from "./pages/AiMendCase";
import { BridgeMindEditorial } from "./pages/BridgeMindEditorial";
import React from "react";
import ReactDOM from "react-dom/client";
import "@fontsource/bagel-fat-one/latin-400.css";
import "@fontsource/space-mono/latin-400.css";
import "@fontsource/space-mono/latin-700.css";
import "@fontsource/instrument-sans/latin-400.css";
import "@fontsource/instrument-sans/latin-500.css";
import "@fontsource/instrument-sans/latin-600.css";
import "@fontsource/instrument-sans/latin-700.css";
import "./styles.css";
import "./portfolioRefinement.css";

import { Router, useRoute } from "./router";
import { Nav } from "./components/Nav";
import { Footer } from "./components/Footer";
import { GlassDefs } from "./components/GlassDefs";
import { WORK } from "./content";
import { FeaturedCaseStudy, Home, NotFound } from "./pages/Pages";

import "./inkPortfolio.css";
import "./sections/cover.css";
import "./redesign/redesign.css";
import "./redesign/motion.css";
import { InkDefs } from "./redesign/InkDefs";
import { PortfolioCase } from "./pages/PortfolioCase";
import { TabBar } from "./mobile/TabBar";
import "./mobile/mobile.css";

function Routes() {
  const { path } = useRoute();
  const p = path.replace(/\/+$/, "") || "/";

  const project = WORK.find(({ slug }) => p === `/work/${slug}`);
  const page = project?.slug === "bridgemind" ? <BridgeMindEditorial project={project} />
    : project?.slug === "aimend" ? <AiMendCase />
    : project?.slug === "doable" ? <DoableEditorial />
    : project ? <FeaturedCaseStudy project={project} />
    : p === "/" ? <Home />
    : p === "/work/portfolio-redesign" || p === "/work/cafe-luna" ? <PortfolioCase />
    : <NotFound />;
  return (
    <div data-route={p} className={p === "/work/bridgemind" ? "page bridge-paper-page" : p === "/" ? "page rd-home" : "page"}>
      <InkDefs />
      {p === "/" && <div className="rd-sky" aria-hidden="true" />}
      <GlassDefs />
      <a href="#main" className="skip">skip to content</a>
      <Nav />
      <main id="main" key={p} className="route">{page}</main>
      <Footer />
      <TabBar />
    </div>
  );
}

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <Router><Routes /></Router>
  </React.StrictMode>
);
