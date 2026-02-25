"use client";
import { useState } from "react";

export default function ImageUpload({
  onUpload,
}: {
  onUpload: (url: string) => void;
}) {
  const [preview, setPreview] = useState("");

  const handle = (e: any) => {
    const file = e.target.files[0];
    const url = URL.createObjectURL(file);
    setPreview(url);
    onUpload(url);
  };

  return (
    <div>
      <input type="file" onChange={handle} />
      {preview && (
        <img src={preview} className="mt-4 h-40 rounded object-cover" />
      )}
    </div>
  );
}
