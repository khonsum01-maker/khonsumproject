"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { supabase } from "../../lib/supabase";
import ImageUploader from "../../components/ImageUploader";

export default function AdminPage() {
  const router = useRouter();

  const [loading, setLoading] = useState(true);
  const [posts, setPosts] = useState([]);
  const [editingId, setEditingId] = useState(null);
  const [saving, setSaving] = useState(false);

  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [imageUrl, setImageUrl] = useState("");
  const [youtubeId, setYoutubeId] = useState("");
  const [tiktokUrl, setTiktokUrl] = useState("");
  const [xUrl, setXUrl] = useState("");

  useEffect(() => {
    checkUser();
    fetchPosts();
  }, []);

  const checkUser = async () => {
    const {
      data: { session },
    } = await supabase.auth.getSession();

    if (!session) {
      router.push("/login");
      return;
    }

    setLoading(false);
  };

  const fetchPosts = async () => {
    const { data, error } = await supabase
      .from("posts")
      .select("*")
      .order("id", { ascending: false });

    if (!error) setPosts(data);
  };

  const logout = async () => {
    await supabase.auth.signOut();
    router.push("/login");
  };

  const clearForm = () => {
    setEditingId(null);
    setTitle("");
    setContent("");
    setImageUrl("");
    setYoutubeId("");
    setTiktokUrl("");
    setXUrl("");
  };

  const createOrUpdatePost = async () => {
    setSaving(true);

    const payload = {
      title,
      content,
      image_url: imageUrl,
      youtube_id: youtubeId,
      tiktok_url: tiktokUrl,
      x_url: xUrl,
    };

    let error;

    if (editingId) {
      ({ error } = await supabase
        .from("posts")
        .update(payload)
        .eq("id", editingId));
    } else {
      ({ error } = await supabase.from("posts").insert([payload]));
    }

    setSaving(false);

    if (error) {
      alert(error.message);
      return;
    }

    clearForm();
    fetchPosts();
  };

  const editPost = (post) => {
    setEditingId(post.id);
    setTitle(post.title || "");
    setContent(post.content || "");
    setImageUrl(post.image_url || "");
    setYoutubeId(post.youtube_id || "");
    setTiktokUrl(post.tiktok_url || "");
    setXUrl(post.x_url || "");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const deletePost = async (id) => {
    if (!confirm("Delete this post? This cannot be undone.")) return;

    const { error } = await supabase.from("posts").delete().eq("id", id);

    if (error) {
      alert(error.message);
      return;
    }

    fetchPosts();
  };

  if (loading) {
    return (
      <main className="min-h-screen bg-[#050505] text-white flex items-center justify-center">
        <p className="text-neutral-500">Checking auth...</p>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#050505] text-white p-6 md:p-10">
      <div className="max-w-6xl mx-auto">

        {/* Header */}
        <div className="flex justify-between items-center mb-10">
          <div>
            <h1 className="text-4xl font-black tracking-[0.2em] uppercase gold-accent">
              KHONSUM
            </h1>
            <p className="text-neutral-500 text-sm mt-1">Admin Dashboard</p>
          </div>

          <div className="flex gap-3">
            <a
              href="/"
              className="px-4 py-2 rounded-xl glass text-sm hover:bg-white/10 transition-all"
            >
              View Site
            </a>
            <button
              onClick={logout}
              className="px-4 py-2 rounded-xl bg-red-500/80 hover:bg-red-500 text-sm transition-all"
            >
              Logout
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">

          {/* Create / Edit Form */}
          <div className="glass rounded-3xl p-8">
            <h2 className="text-2xl font-bold mb-6">
              {editingId ? "✏️ Edit Post" : "＋ New Post"}
            </h2>

            <div className="space-y-4">
              <input
                className="w-full bg-neutral-900 rounded-xl p-4 outline-none focus:ring-1 focus:ring-white/20 transition-all"
                placeholder="Post title"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
              />

              <textarea
                className="w-full bg-neutral-900 rounded-xl p-4 min-h-[120px] outline-none focus:ring-1 focus:ring-white/20 transition-all resize-none"
                placeholder="Post content"
                value={content}
                onChange={(e) => setContent(e.target.value)}
              />

              {/* Image Uploader */}
              <div>
                <p className="text-xs text-neutral-500 mb-2 uppercase tracking-widest">
                  Upload Image / Video
                </p>
                <ImageUploader onUpload={(url) => setImageUrl(url)} />
              </div>

              <input
                className="w-full bg-neutral-900 rounded-xl p-4 outline-none focus:ring-1 focus:ring-white/20 transition-all"
                placeholder="Or paste Image / Video URL"
                value={imageUrl}
                onChange={(e) => setImageUrl(e.target.value)}
              />

              <input
                className="w-full bg-neutral-900 rounded-xl p-4 outline-none focus:ring-1 focus:ring-white/20 transition-all"
                placeholder="YouTube Video ID (e.g. dQw4w9WgXcQ)"
                value={youtubeId}
                onChange={(e) => setYoutubeId(e.target.value)}
              />

              <input
                className="w-full bg-neutral-900 rounded-xl p-4 outline-none focus:ring-1 focus:ring-white/20 transition-all"
                placeholder="TikTok URL"
                value={tiktokUrl}
                onChange={(e) => setTiktokUrl(e.target.value)}
              />

              <input
                className="w-full bg-neutral-900 rounded-xl p-4 outline-none focus:ring-1 focus:ring-white/20 transition-all"
                placeholder="X.com Post URL"
                value={xUrl}
                onChange={(e) => setXUrl(e.target.value)}
              />

              <div className="flex gap-3 pt-2">
                <button
                  onClick={createOrUpdatePost}
                  disabled={saving}
                  className="flex-1 bg-white text-black py-4 rounded-xl font-semibold hover:bg-neutral-200 transition-all disabled:opacity-50"
                >
                  {saving
                    ? "Saving..."
                    : editingId
                    ? "Update Post"
                    : "Publish Post"}
                </button>

                {editingId && (
                  <button
                    onClick={clearForm}
                    className="px-6 py-4 rounded-xl bg-neutral-800 hover:bg-neutral-700 transition-all"
                  >
                    Cancel
                  </button>
                )}
              </div>
            </div>
          </div>

          {/* Posts List */}
          <div className="glass rounded-3xl p-8">
            <h2 className="text-2xl font-bold mb-6">
              Manage Posts ({posts.length})
            </h2>

            {posts.length === 0 ? (
              <p className="text-neutral-600 text-center py-16">
                No posts yet. Create your first one!
              </p>
            ) : (
              <div className="space-y-4 max-h-[700px] overflow-y-auto pr-1">
                {posts.map((post) => (
                  <div
                    key={post.id}
                    className="bg-neutral-900 rounded-2xl p-4"
                  >
                    <h3 className="text-lg font-semibold mb-1 truncate">
                      {post.title || "(no title)"}
                    </h3>

                    <p className="text-sm text-neutral-500 line-clamp-2 mb-3">
                      {post.content || "(no content)"}
                    </p>

                    <div className="flex items-center justify-between">
                      <span className="text-xs text-neutral-600">
                        ❤️ {post.likes || 0} · 👎 {post.dislikes || 0}
                      </span>

                      <div className="flex gap-2">
                        <button
                          onClick={() => editPost(post)}
                          className="px-3 py-1.5 rounded-lg bg-blue-500/80 hover:bg-blue-500 text-sm transition-all"
                        >
                          Edit
                        </button>
                        <button
                          onClick={() => deletePost(post.id)}
                          className="px-3 py-1.5 rounded-lg bg-red-500/80 hover:bg-red-500 text-sm transition-all"
                        >
                          Delete
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

        </div>
      </div>
    </main>
  );
}
