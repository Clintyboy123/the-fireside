import { MotionConfig } from "motion/react";
import { Route, Routes, useLocation } from "react-router";
import MainLayout from "./layouts/MainLayout";
import { OrderProvider } from "./context/OrderContext";
import { lazy, Suspense, useEffect } from "react";
import Home from "./pages/Home";

// Only the home page ships in the first download; the other pages load in the background once the home page
// is up, so the first screen arrives sooner on a phone and moving between pages stays instant.
const pages = {
  menu: () => import("./pages/Menu"),
  story: () => import("./pages/OurStory"),
  book: () => import("./pages/Book"),
  contact: () => import("./pages/Contact"),
  notFound: () => import("./pages/NotFound"),
};
const Menu = lazy(pages.menu);
const OurStory = lazy(pages.story);
const Book = lazy(pages.book);
const Contact = lazy(pages.contact);
const NotFound = lazy(pages.notFound);

export default function App() {
  const location = useLocation();

  useEffect(() => {
    const warm = () => Object.values(pages).forEach((load) => load());
    const idle = window.requestIdleCallback || ((fn) => setTimeout(fn, 2500));
    const start = () => idle(warm);
    if (document.readyState === "complete") start();
    else window.addEventListener("load", start, { once: true });
  }, []);

  return (
    // reducedMotion="user": visitors who ask their device for less motion get fades without movement.
    <MotionConfig reducedMotion="user">
      <OrderProvider>
        <MainLayout>
          <Suspense fallback={<div className="min-h-screen" />}>
            <Routes location={location}>
              <Route path="/" element={<Home />} />
              <Route path="/menu" element={<Menu />} />
              <Route path="/our-story" element={<OurStory />} />
              <Route path="/book" element={<Book />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </Suspense>
        </MainLayout>
      </OrderProvider>
    </MotionConfig>
  );
}
