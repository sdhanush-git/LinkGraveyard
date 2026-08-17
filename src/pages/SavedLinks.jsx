import React from "react";
import Cards from "../components/Cards";
import { useLinks } from "../Context/UserContext";
import Header from "../components/Header";
import { FaArrowLeft } from "react-icons/fa6";
import { useNavigate } from "react-router-dom";

const SavedLinks = () => {
  const { links } = useLinks();
  const navigate = useNavigate();

  const handleBack = () => {
    navigate("/linkgraveyard");
  };

  return (
    <div className="min-h-screen bg-white">
      <Header />

      {/* Back Button */}
      <div className="mx-auto w-full max-w-6xl px-4 pt-6 sm:px-6">
        <button
          type="button"
          onClick={handleBack}
          className="group inline-flex items-center gap-2 rounded-lg border border-gray-200 bg-white px-3 py-2 text-sm font-medium text-gray-600 shadow-sm transition-all hover:border-gray-300 hover:bg-gray-50 hover:text-gray-900"
        >
          <FaArrowLeft className="text-sm transition-transform group-hover:-translate-x-1" />
          Back
        </button>
      </div>

      {/* Cards */}
      <Cards links={links} />
    </div>
  );
};

export default SavedLinks;
