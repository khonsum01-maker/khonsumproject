"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import PostCard from "../components/PostCard";
import { supabase } from "../lib/supabase";

export default function Home() {
  const [posts, setPosts] = useState([]);
  const [session, setSession] = useState(null);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    fetchPosts();
    checkSession();
  }, []);

  const checkSession = async () => {
    const {
      data: { session },
    } = await supabase.auth.getSession();
    setSession(session);
  };

  const fetchPosts = async () => {
    const { data, error } = await supabase.from("posts").select("*");

    if (error) {
      console.error("Error fetching posts:", error);
      return;
    }

    const sortedPosts = data.sort((a, b) => {
      const scoreA = (a.likes || 0) - (a.dislikes || 0);
      const scoreB = (b.likes || 0) - (b.dislikes || 0);
      return scoreB - scoreA;
    });

    setPosts(sortedPosts);
  };

  return (
    <main className="min-h-screen feed-gradient text-white">
      {/* Nav */}
      <nav className="sticky top-0 z-50 border-b border-white/5 glass">
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
          <h1 className="text-3xl md:text-4xl font-black tracking-[0.25em] uppercase gold-accent">
            KHONSUM
          </h1>

          <div className="flex items-center gap-4">
            {session && (
              <a
                href="/admin"
                className="px-4 py-2 rounded-full glass text-sm hover:bg-white/10 transition-all"
              >
                Admin
              </a>
            )}

            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="w-12 h-12 rounded-full glass flex flex-col justify-center items-center gap-1"
            >
              <span className="w-5 h-[2px] bg-white"></span>
              <span className="w-5 h-[2px] bg-white"></span>
              <span className="w-5 h-[2px] bg-white"></span>
            </button>
          </div>
        </div>

        <AnimatePresence>
          {menuOpen && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
              className="border-t border-white/10"
            >
              <div className="max-w-7xl mx-auto px-6 py-6 flex flex-col gap-4 text-sm text-neutral-300">
                <a
                  href="https://www.tiktok.com/@khonsum.01"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 hover:text-white transition-all"
                >
                  <span className="text-lg">🎵</span> TikTok
                </a>
                <a
                  href="https://x.com/Khonsum_"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 hover:text-white transition-all"
                >
                  <span className="text-lg">𝕏</span> X.com
                </a>
                <a
                  href="https://www.instagram.com/khonsum01/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 hover:text-white transition-all"
                >
                  <span className="text-lg">📸</span> Instagram
                </a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      {/* Feed */}
      <section className="max-w-7xl mx-auto px-4 py-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-12"
        >
          <h2 className="text-5xl md:text-7xl font-black leading-none tracking-tight mb-4">
            Ranked Feed
          </h2>
          <p className="text-neutral-500 text-lg">
            Vote on what rises to the top.
          </p>
        </motion.div>

        {posts.length === 0 ? (
          <div className="text-center text-neutral-600 py-24 text-xl">
            No posts yet. Check back soon.
          </div>
        ) : (
          <div className="columns-1 md:columns-2 lg:columns-3 gap-6 space-y-6">
            {posts.map((post) => (
              <PostCard key={post.id} post={post} refreshPosts={fetchPosts} />
            ))}
          </div>
        )}
      </section>
    </main>
  );
}
