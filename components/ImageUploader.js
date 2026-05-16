"use client";

import { useCallback, useState } from "react";
import { useDropzone } from "react-dropzone";
import { supabase } from "../lib/supabase";

export default function ImageUploader({ onUpload }) {
  const [uploading, setUploading] = useState(false);
  const [preview, setPreview] = useState(null);

  const onDrop = useCallback(async (acceptedFiles) => {
    const file = acceptedFiles[0];
    if (!file) return;

    setUploading(true);

    const fileExt = file.name.split(".").pop();
    const fileName = `${Date.now()}.${fileExt}`;

    const { error } = await supabase.storage
      .from("media")
      .upload(fileName, file);

    if (error) {
      alert("Upload failed: " + error.message);
      setUploading(false);
      return;
    }

    const { data } = supabase.storage.from("media").getPublicUrl(fileName);

    setPreview(data.publicUrl);
    onUpload(data.publicUrl);
    setUploading(false);
  }, [onUpload]);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      "image/*": [],
      "video/*": [],
    },
    multiple: false,
  });

  return (
    <div className="space-y-3">
      <div
        {...getRootProps()}
        className={`border border-dashed rounded-2xl p-8 text-center cursor-pointer transition-all ${
          isDragActive
            ? "border-white/40 bg-white/10"
            : "border-white/10 hover:bg-white/5"
        }`}
      >
        <input {...getInputProps()} />

        {isDragActive ? (
          <p className="text-neutral-300 text-sm">Drop it here...</p>
        ) : (
          <p className="text-neutral-500 text-sm">
            Drag & drop an image or video, or{" "}
            <span className="text-white underline underline-offset-2">browse</span>
          </p>
        )}
      </div>

      {uploading && (
        <p className="text-sm text-neutral-500 animate-pulse">Uploading...</p>
      )}

      {preview && !uploading && (
        <div className="relative">
          <img
            src={preview}
            alt="preview"
            className="rounded-2xl max-h-[300px] w-full object-cover"
          />
          <button
            onClick={() => { setPreview(null); onUpload(""); }}
            className="absolute top-2 right-2 bg-black/60 text-white rounded-full w-7 h-7 text-xs hover:bg-black/80"
          >
            ✕
          </button>
        </div>
      )}
    </div>
  );
}
