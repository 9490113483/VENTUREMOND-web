import React from "react";

import BlogsHero from "../components/Blogs/BlogsHero";
import BlogsCaseStories from "../components/Blogs/BlogsCaseStories";
import BlogsFounderNotes from "../components/Blogs/BlogsFounderNotes";
import BehindTheBuilds from "../components/Blogs/BehindTheBuilds";
import VentureStories from "../components/Blogs/VentureStories";
import BlogsCTA from "../components/Blogs/BlogsCTA";

function BlogsPage() {
  return (
    <div className="blogs-page">
      <BlogsHero />
      <BlogsCaseStories />
      <BlogsFounderNotes />
      <BehindTheBuilds />
      <VentureStories />
      <BlogsCTA />
    </div>
  );
}

export default BlogsPage;
