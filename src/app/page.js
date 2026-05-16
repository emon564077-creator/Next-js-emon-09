"use client";

import { useState, useRef } from "react";

export default function Page() {
  const [audio, setAudio] = useState(null);
  const [convertedUrl, setConvertedUrl] = useState("");
  const audioRef = useRef();

  // File Upload
  const handleFileChange = (e) => {
    const file = e.target.files[0];

    if (file) {
      setAudio(file);

      // Fake Convert (MP3 Preview)
      const url = URL.createObjectURL(file);
      setConvertedUrl(url);
    }
  };

  // Download MP3
  const handleDownload = () => {
    const link = document.createElement("a");
    link.href = convertedUrl;
    link.download = "converted.mp3";
    link.click();
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 p-5">
      <div className="bg-white shadow-lg rounded-2xl p-6 w-full max-w-md">
        <h1 className="text-3xl font-bold text-center mb-5">
          MP3 Converter
        </h1>

        <input
          type="file"
          accept="audio/*"
          onChange={handleFileChange}
          className="w-full border p-2 rounded-lg"
        />

        {convertedUrl && (
          <div className="mt-5">
            <audio controls ref={audioRef} className="w-full">
              <source src={convertedUrl} type="audio/mpeg" />
            </audio>

            <button
              onClick={handleDownload}
              className="mt-4 w-full bg-blue-500 hover:bg-blue-600 text-white py-2 rounded-lg"
            >
              Download MP3
            </button>
          </div>
        )}
      </div>
    </div>
  );
}