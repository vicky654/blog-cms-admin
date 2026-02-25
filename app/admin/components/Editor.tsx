"use client";

import dynamic from "next/dynamic";
import "react-quill-new/dist/quill.snow.css";

const ReactQuill = dynamic(() => import("react-quill-new"), {
  ssr: false,
});

export default function Editor({
  value,
  onChange,
}: {
  value: string;
  onChange: (v: string) => void;
}) {
  return (
    <div className="bg-white rounded-lg border border-gray-200">
      <ReactQuill
        theme="snow"
        value={value}
        onChange={onChange}
        className="text-black"
        placeholder=" Add  Details"
      />
    </div>
  );
}
