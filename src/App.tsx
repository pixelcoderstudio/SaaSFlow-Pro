import { HashRouter, Route, Routes } from "react-router-dom";
import { ThemeProvider } from "@/context/ThemeContext";
import { UIProvider } from "@/context/UIContext";
import { SiteLayout } from "@/layouts/SiteLayout";
import { Home } from "@/pages/Home";
import { Features } from "@/pages/Features";
import { Pricing } from "@/pages/Pricing";
import { About } from "@/pages/About";
import { Blog } from "@/pages/Blog";
import { BlogPost } from "@/pages/BlogPost";
import { Contact } from "@/pages/Contact";
import { Legal } from "@/pages/Legal";
import { NotFound } from "@/pages/NotFound";

export default function App() {
  return (
    <HashRouter>
      <ThemeProvider>
        <UIProvider>
          <Routes>
            <Route element={<SiteLayout />}>
              <Route index element={<Home />} />
              <Route path="features" element={<Features />} />
              <Route path="pricing" element={<Pricing />} />
              <Route path="about" element={<About />} />
              <Route path="blog" element={<Blog />} />
              <Route path="blog/:slug" element={<BlogPost />} />
              <Route path="contact" element={<Contact />} />
              <Route path="legal/:type" element={<Legal />} />
              <Route path="*" element={<NotFound />} />
            </Route>
          </Routes>
        </UIProvider>
      </ThemeProvider>
    </HashRouter>
  );
}
