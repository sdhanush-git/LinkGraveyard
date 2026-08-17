import React from "react";
import { FaFilePen, FaRegClone, FaTrash } from "react-icons/fa6";

const ButtonGroup = ({ link, onEdit, onDelete }) => {
  const btnClass =
    "py-2 px-3 -ms-px first:rounded-s-lg first:ms-0 last:rounded-e-lg inline-flex items-center justify-center text-sm font-medium focus:z-10 bg-white border border-gray-200 text-gray-800 shadow-sm hover:bg-gray-50 focus:outline-none disabled:opacity-50";

  // COPY
  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(link.link);

      alert("Link copied!");
    } catch (error) {
      console.error("COPY ERROR:", error);
    }
  };

  return (
    <div className="inline-flex rounded-lg shadow-sm">
      {/* EDIT */}
      <button
        type="button"
        className={btnClass}
        onClick={() => onEdit(link)}
        title="Edit"
      >
        <FaFilePen />
      </button>

      {/* COPY */}
      <button
        type="button"
        className={btnClass}
        onClick={handleCopy}
        title="Copy URL"
      >
        <FaRegClone />
      </button>

      {/* DELETE */}
      <button
        type="button"
        className={btnClass}
        onClick={() => onDelete(link.id)}
        title="Delete"
      >
        <FaTrash />
      </button>
    </div>
  );
};

export default ButtonGroup;
