import React, { useState } from "react";
import Cards from "../components/Cards";
import { useLinks } from "../Context/UserContext";
import Header from "../components/Header";
import { FaArrowLeft, FaMagnifyingGlass, FaXmark } from "react-icons/fa6";
import { useNavigate } from "react-router-dom";

const SavedLinks = () => {
  const { links } = useLinks();
  const navigate = useNavigate();

  const [search, setSearch] = useState("");

  const handleBack = () => {
    navigate("/linkgraveyard");
  };

  // Search by title, URL, or description
  const filteredLinks = links.filter((link) => {
    const searchText = search.toLowerCase();

    return (
      link.title?.toLowerCase().includes(searchText) ||
      link.link?.toLowerCase().includes(searchText) ||
      link.description?.toLowerCase().includes(searchText)
    );
  });

  return (
    <div className="min-h-screen bg-white">
      <Header />

      {/* Back Button + Search */}
      <div className="mx-auto flex w-full max-w-6xl items-center gap-4 px-4 pt-6 sm:px-6">
        {/* Back Button */}
        <button
          type="button"
          onClick={handleBack}
          className="group inline-flex shrink-0 items-center gap-2 rounded-lg border border-gray-200 bg-white px-3 py-2 text-sm font-medium text-gray-600 shadow-sm transition-all hover:border-gray-300 hover:bg-gray-50 hover:text-gray-900"
        >
          <FaArrowLeft className="text-sm transition-transform group-hover:-translate-x-1" />
          Back
        </button>

        {/* Search */}
        <div className="relative mx-auto w-full max-w-md">
          <FaMagnifyingGlass className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-sm text-gray-400" />

          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search your saved links..."
            className="w-full rounded-lg border border-gray-200 bg-white py-2.5 pl-10 pr-10 text-sm text-gray-800 shadow-sm outline-none transition-all placeholder:text-gray-400 hover:border-gray-300 focus:border-violet-500 focus:ring-4 focus:ring-violet-500/10"
          />

          {/* Clear Search */}
          {search && (
            <button
              type="button"
              onClick={() => setSearch("")}
              className="absolute right-3 top-1/2 -translate-y-1/2 rounded-md p-1 text-gray-400 transition hover:bg-gray-100 hover:text-gray-700"
              aria-label="Clear search"
            >
              <FaXmark />
            </button>
          )}
        </div>

        {/* Right spacing for balance */}
        <div className="hidden w-[70px] shrink-0 sm:block"></div>
      </div>

      {/* Search Result */}
      <div className="mx-auto w-full max-w-6xl px-4 pt-5 sm:px-6">
        {search && (
          <p className="text-sm text-gray-500">
            {filteredLinks.length}{" "}
            {filteredLinks.length === 1 ? "link" : "links"} found
          </p>
        )}
      </div>

      {/* Cards */}
      {filteredLinks.length > 0 ? (
        <Cards links={filteredLinks} />
      ) : (
        <div className="mx-auto flex max-w-6xl justify-center px-4 py-20">
          <div className="text-center">
            <h3 className="text-base font-semibold text-gray-800">
              No links found
            </h3>

            <p className="mt-1 text-sm text-gray-500">
              Try searching with a different title, URL, or description.
            </p>
          </div>
        </div>
      )}
    </div>
  );
};

export default SavedLinks;
