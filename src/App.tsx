import { Route, Routes } from "react-router-dom";
import { Layout } from "@/components/layout/Layout";
import { About } from "@/pages/About";
import { BlogDetail } from "@/pages/BlogDetail";
import { Blogs } from "@/pages/Blogs";
import { Home } from "@/pages/Home";
import { NotFound } from "@/pages/NotFound";
import { Projects } from "@/pages/Projects";

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="about" element={<About />} />
        <Route path="projects" element={<Projects />} />
        <Route path="blogs" element={<Blogs />} />
        <Route path="blogs/:slug" element={<BlogDetail />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}
