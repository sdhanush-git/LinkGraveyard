import React, { useEffect, useState } from "react";
import { useLinks } from "../Context/UserContext";

const Form = () => {
  const { addLink, editingLink, updateLink, cancelEdit } = useLinks();

  const [data, setData] = useState({
    title: "",
    link: "",
    description: "",
  });

  // Load selected card into form
  useEffect(() => {
    if (editingLink) {
      setData({
        title: editingLink.title,
        link: editingLink.link,
        description: editingLink.description,
      });
    }
  }, [editingLink]);

  const handleChange = (e) => {
    setData((previousData) => ({
      ...previousData,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (editingLink) {
      // EDIT
      await updateLink(editingLink.id, data);
    } else {
      // ADD
      await addLink(data);
    }

    setData({
      title: "",
      link: "",
      description: "",
    });
  };

  const handleCancel = () => {
    cancelEdit();

    setData({
      title: "",
      link: "",
      description: "",
    });
  };

  return (
    <div>
      <div className="mt-10 rounded-2xl border border-gray-200 bg-white/90 p-5 shadow-xl shadow-gray-200/40 backdrop-blur-md sm:mt-12 sm:p-8">
        <form className="space-y-6" onSubmit={handleSubmit}>
          {/* Title */}
          <div>
            <label
              htmlFor="title"
              className="mb-2 block text-sm font-medium text-gray-800"
            >
              Title
            </label>

            <input
              id="title"
              type="text"
              name="title"
              value={data.title}
              onChange={handleChange}
              placeholder="React Documentation"
              required
              className="block w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 text-sm text-gray-900 outline-none transition placeholder:text-gray-400 hover:border-gray-300 focus:border-violet-500 focus:bg-white focus:ring-4 focus:ring-violet-500/10"
            />
          </div>

          {/* URL */}
          <div>
            <label
              htmlFor="link"
              className="mb-2 block text-sm font-medium text-gray-800"
            >
              URL
            </label>

            <input
              id="link"
              type="url"
              name="link"
              value={data.link}
              onChange={handleChange}
              placeholder="https://react.dev"
              required
              className="block w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 text-sm text-gray-900 outline-none transition placeholder:text-gray-400 hover:border-gray-300 focus:border-violet-500 focus:bg-white focus:ring-4 focus:ring-violet-500/10"
            />
          </div>

          {/* Description */}
          <div>
            <div className="mb-2 flex items-center justify-between">
              <label
                htmlFor="description"
                className="block text-sm font-medium text-gray-800"
              >
                Description
              </label>

              <span className="text-xs text-gray-400">Optional</span>
            </div>

            <textarea
              id="description"
              name="description"
              rows="4"
              value={data.description}
              onChange={handleChange}
              placeholder="Official React documentation"
              className="block w-full resize-none rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 text-sm text-gray-900 outline-none transition placeholder:text-gray-400 hover:border-gray-300 focus:border-violet-500 focus:bg-white focus:ring-4 focus:ring-violet-500/10"
            />
          </div>

          {/* Divider */}
          <div className="border-t border-gray-100" />

          {/* Buttons */}
          <div className="flex gap-3">
            {/* Cancel */}
            {editingLink && (
              <button
                type="button"
                onClick={handleCancel}
                className="w-1/3 rounded-xl border border-gray-200 bg-white px-5 py-3 text-sm font-medium text-gray-700 transition hover:bg-gray-50"
              >
                Cancel
              </button>
            )}

            {/* Submit */}
            <button
              type="submit"
              className={`group flex items-center justify-center gap-x-2 rounded-xl bg-gray-900 px-5 py-3 text-sm font-medium text-white transition hover:bg-violet-600 ${
                editingLink ? "w-2/3" : "w-full"
              }`}
            >
              {editingLink ? "Update Link" : "Save Link"}

              <svg
                className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
                viewBox="0 0 16 16"
                fill="none"
              >
                <path
                  d="M3.5 8h9M9 4.5L12.5 8 9 11.5"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Form;
