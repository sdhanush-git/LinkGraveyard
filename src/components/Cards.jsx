import React from "react";
import ButtonGroup from "../utility/ButtonGroup";
import { useLinks } from "../Context/UserContext";
import { useNavigate } from "react-router-dom";

const Cards = ({ links = [] }) => {
  const { deleteLink, startEdit } = useLinks();

  const navigate = useNavigate();

  const handleEdit = (link) => {
    startEdit(link);

    navigate("/linkgraveyard");
  };

  const handleDelete = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this link?",
    );

    if (!confirmDelete) {
      return;
    }

    await deleteLink(id);
  };

  return (
    <div className="mx-auto grid w-full max-w-6xl grid-cols-1 gap-5 p-4 sm:p-6 md:grid-cols-2">
      {links.map((link) => (
        <div
          key={link.id}
          className="flex h-full min-w-0 flex-col rounded-xl border border-gray-200 bg-white shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md"
        >
          <div className="flex h-full flex-col p-5">
            {/* Header */}
            <div className="mb-4 flex items-start justify-between gap-4">
              <h3 className="min-w-0 flex-1 break-words text-base font-semibold leading-6 text-gray-800">
                {link.title}
              </h3>

              <div className="shrink-0">
                <ButtonGroup
                  link={link}
                  onEdit={handleEdit}
                  onDelete={handleDelete}
                />
              </div>
            </div>

            {/* URL */}
            <a
              href={link.link}
              target="_blank"
              rel="noopener noreferrer"
              className="mb-2 block min-w-0 truncate text-sm font-medium text-gray-500 transition-colors hover:text-violet-600"
              title={link.link}
            >
              {link.link}
            </a>

            {/* Description */}
            <p className="mb-5 line-clamp-2 text-sm leading-6 text-gray-500">
              {link.description}
            </p>

            {/* Bottom Button */}
            <div className="mt-auto">
              <a
                href={link.link}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-blue-700"
              >
                Go somewhere
              </a>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default Cards;
