"use client";

import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import { supabase } from "../lib/supabase";

export default function PostCard({ post, refreshPosts }) {
  const [hasLiked, setHasLiked] = useState(false);
  const [hasDisliked, setHasDisliked] = useState(false);

  useEffect(() => {
    const likedPosts = JSON.parse(localStorage.getItem("likedPosts")) || [];
    const dislikedPosts = JSON.parse(localStorage.getItem("dislikedPosts")) || [];

    setHasLiked(likedPosts.includes(post.id));
    setHasDisliked(dislikedPosts.includes(post.id));

    // Load Twitter/X embed script
    if (post.x_url) {
      const twitterScript = document.createElement("script");
      twitterScript.src = "https://platform.twitter.com/widgets.js";
      twitterScript.async = true;
      document.body.appendChild(twitterScript);
    }

    // Load TikTok embed script
    if (post.tiktok_url) {
      const tiktokScript = document.createElement("script");
      tiktokScript.src = "https://www.tiktok.com/embed.js";
      tiktokScript.async = true;
      document.body.appendChild(tiktokScript);
    }
  }, [post.id, post.x_url, post.tiktok_url]);

  const handleLike = async () => {
    if (hasLiked || hasDisliked) return;

    const newLikes = (post.likes || 0) + 1;

    const { error } = await supabase
      .from("posts")
      .update({ likes: newLikes })
      .eq("id", post.id);

    if (!error) {
      const likedPosts = JSON.parse(localStorage.getItem("likedPosts")) || [];
      likedPosts.push(post.id);
      localStorage.setItem("likedPosts", JSON.stringify(likedPosts));
      setHasLiked(true);
      refreshPosts();
    }
  };

  const handleDislike = async () => {
    if (hasLiked || hasDisliked) return;

    const newDislikes = (post.dislikes || 0) + 1;

    const { error } = await supabase
      .from("posts")
      .update({ dislikes: newDislikes })
      .eq("id", post.id);

    if (!error) {
      const dislikedPosts = JSON.parse(localStorage.getItem("dislikedPosts")) || [];
      dislikedPosts.push(post.id);
      localStorage.setItem("dislikedPosts", JSON.stringify(dislikedPosts));
      setHasDisliked(true);
      refreshPosts();
    }
  };

  const isVideo =
    post.image_url &&
    (post.image_url.endsWith(".mp4") ||
      post.image_url.endsWith(".webm") ||
      post.image_url.endsWith(".mov"));

  const score = (post.likes || 0) - (post.dislikes || 0);

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      whileHover={{ y: -4 }}
      className="glass rounded-3xl overflow-hidden mb-6 break-inside-avoid"
    >
      {/* Image */}
      {post.image_url && !isVideo && (
        <img
          src={post.image_url}
          alt={post.title || "post"}
          className="w-full object-cover"
        />
      )}

      {/* Video */}
      {post.image_url && isVideo && (
        <video controls className="w-full object-cover">
          <source src={post.image_url} />
        </video>
      )}

      <div className="p-5">
        {post.title && (
          <h2 className="text-xl font-bold mb-2">{post.title}</h2>
        )}

        {post.content && (
          <p className="text-neutral-300 leading-relaxed mb-4 text-sm">
            {post.content}
          </p>
        )}

        {/* YouTube embed */}
        {post.youtube_id && (
          <div className="aspect-video rounded-2xl overflow-hidden mt-4">
            <iframe
              className="w-full h-full"
              src={`https://www.youtube.com/embed/${post.youtube_id}`}
              allowFullScreen
            />
          </div>
        )}

        {/* TikTok embed */}
        {post.tiktok_url && (
          <div className="mt-4">
            <blockquote
              className="tiktok-embed"
              cite={post.tiktok_url}
              data-video-id={post.tiktok_url.split("/video/")[1]?.split("?")[0]}
            >
              <section></section>
            </blockquote>
          </div>
        )}

        {/* X / Twitter embed */}
        {post.x_url && (
          <div className="mt-4 overflow-hidden rounded-2xl">
            <blockquote className="twitter-tweet">
              <a href={post.x_url}></a>
            </blockquote>
          </div>
        )}

        {/* Vote bar */}
        <div className="flex items-center gap-6 mt-6 border-t border-white/10 pt-4">
          <button
            onClick={handleLike}
            disabled={hasLiked || hasDisliked}
            className={`flex items-center gap-2 transition-all ${
              hasLiked
                ? "opacity-50 cursor-not-allowed"
                : "hover:scale-110 active:scale-95"
            }`}
          >
            <span className="text-xl">❤️</span>
            <span className="text-sm font-medium">{post.likes || 0}</span>
          </button>

          <button
            onClick={handleDislike}
            disabled={hasLiked || hasDisliked}
            className={`flex items-center gap-2 transition-all ${
              hasDisliked
                ? "opacity-50 cursor-not-allowed"
                : "hover:scale-110 active:scale-95"
            }`}
          >
            <span className="text-xl">👎</span>
            <span className="text-sm font-medium">{post.dislikes || 0}</span>
          </button>

          <span
            className={`ml-auto text-xs font-bold ${
              score > 0 ? "text-emerald-400" : score < 0 ? "text-red-400" : "text-neutral-500"
            }`}
          >
            {score > 0 ? `+${score}` : score}
          </span>
        </div>
      </div>
    </motion.div>
  );
}
