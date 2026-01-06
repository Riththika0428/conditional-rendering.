import { useState } from "react";

function App() {
  const [showContent, setShowContent] = useState(false);

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-900">
      <div className="bg-gray-800 text-white p-10 rounded-xl shadow-lg w-[420px] text-center">
        <h1 className="text-2xl font-semibold mb-6">
          Conditional Rendering Example
        </h1>

        <button
          onClick={() => setShowContent(!showContent)}
          className="bg-white text-gray-900 px-4 py-2 rounded-md font-medium hover:bg-gray-200 transition"
        >
          {showContent ? "Hide Content" : "Show Content"}
        </button>

        {/* Conditional Rendering */}
        {showContent && (
          <div className="mt-6 border border-gray-500 p-4 rounded-md">
            <p>This content is displayed conditionally.</p>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;
