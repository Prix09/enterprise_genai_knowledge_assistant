import { useState } from "react";
import axios from "../../api/axios";

function UploadDocument() {
  const [file, setFile] = useState(null);
  const [status, setStatus] = useState("");

    const handleUpload = async () => {
    if (!file) {
      setStatus("Please select a file first");
      return;
    }

    setStatus("Uploading...");
    const formData = new FormData();
    formData.append("file", file);

    try {
      const res = await axios.post("/documents/", formData);
      setStatus(`Upload successful: ${res.data.message || "Done"}`);
    } catch (err) {
      console.error("Upload error:", err);
      setStatus(`Upload failed: ${err.response?.data?.detail || err.message}`);
    }
  };

  return (
    <div>

      <div className="border-2 border-dashed border-gray-400 rounded-lg p-10 text-center bg-gray-50 hover:bg-gray-100 transition">

        <p className="text-gray-500 mb-4">
          Drag & Drop Document Here
        </p>

        <input
          type="file"
          className="mx-auto mb-4 block"
          onChange={(e) => setFile(e.target.files[0])}
        />

        <button
          onClick={handleUpload}
          className="bg-blue-600 text-white px-6 py-2 rounded-md hover:bg-blue-700 transition"
        >
          Upload
        </button>

        {status && (
          <p className="mt-4 text-sm text-gray-600">
            {status}
          </p>
        )}

      </div>

    </div>
  );
}

export default UploadDocument;