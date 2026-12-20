"use client";

import { useState } from "react";
import Navbar from "./Navbar";
import Header from "./Header";
import Work from "./Work";
import About from "./About";
import Services from "./Services";
import Contact from "./Contact";
import Footer from "./Footer";
import AIChat from "./AIChat";

export default function HomeContent({ projects }) {
  const [showChat, setShowChat] = useState(false);

  return (
    <div className="min-h-svh bg-paper text-ink">
      <a
        href="#main-content"
        className="sr-only fixed left-4 top-4 z-[100] rounded-full bg-plum px-5 py-3 font-medium text-paper focus:not-sr-only"
      >
        Skip to main content
      </a>
      <Navbar onChatClick={() => setShowChat(true)} />
      <main id="main-content">
        <Header />
        <Work projects={projects} />
        <About />
        <Services />
        <Contact />
      </main>
      <Footer />
      {showChat && <AIChat onClose={() => setShowChat(false)} />}
    </div>
  );
}
