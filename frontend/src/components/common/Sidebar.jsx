import { Link } from "react-router-dom";

function Sidebar() {
  return (
    <div className="w-64 bg-gray-900 text-white p-6 flex flex-col">

      <h2 className="text-xl font-bold mb-8">
        Assistant
      </h2>

      <nav className="flex flex-col gap-4">

        <Link
          to="/chat"
          className="hover:bg-gray-800 p-2 rounded transition"
        >
          Chat
        </Link>

        <Link
          to="/documents"
          className="hover:bg-gray-800 p-2 rounded transition"
        >
          Upload Documents
        </Link>

        <Link
          to="/scrape"
          className="hover:bg-gray-800 p-2 rounded transition"
        >
          Scrape Website
        </Link>

        <Link
          to="/evaluation"
          className="hover:bg-gray-800 p-2 rounded transition"
        >
          Evaluation
        </Link>

      </nav>

    </div>
  );
}

export default Sidebar;