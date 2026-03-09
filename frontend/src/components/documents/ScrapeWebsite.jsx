import { useState } from "react";
import axios from "../../api/axios";

function ScrapeWebsite() {

  const [url, setUrl] = useState("");
  const [status, setStatus] = useState("");

  const handleScrape = async () => {

    try {

      await axios.post("/scrape/scrape", {
        url: url
      });

      setStatus("Website indexed successfully");

    } catch {

      setStatus("Scraping failed");

    }

  };

  return (
    <div className="bg-white p-6 rounded shadow">

      <h2 className="font-semibold mb-3">
        Scrape Website
      </h2>

      <input
        value={url}
        onChange={(e) => setUrl(e.target.value)}
        placeholder="https://example.com"
        className="border p-2 w-full mb-3"
      />

      <button
        onClick={handleScrape}
        className="bg-blue-600 text-white px-4 py-2 rounded"
      >
        Scrape
      </button>

      {status && <p className="mt-3">{status}</p>}

    </div>
  );
}

export default ScrapeWebsite;