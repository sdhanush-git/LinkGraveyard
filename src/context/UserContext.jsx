import React, { createContext, useContext, useEffect, useState } from "react";

const LinkUserContext = createContext(null);

export const LinkUserProvider = ({ children }) => {
  const [links, setLinks] = useState([]);
  const [editingLink, setEditingLink] = useState(null);

  const url = "https://6a82a889cb486d243402be48.mockapi.io/link/01/links";

  // =========================
  // GET LINKS
  // =========================
  useEffect(() => {
    const getLinks = async () => {
      try {
        const response = await fetch(url);

        if (!response.ok) {
          throw new Error("Failed to fetch links");
        }

        const data = await response.json();

        setLinks(data);
      } catch (error) {
        console.error("GET ERROR:", error);
      }
    };

    getLinks();
  }, []);

  // =========================
  // ADD LINK
  // =========================
  const addLink = async (newLink) => {
    try {
      const response = await fetch(url, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(newLink),
      });

      if (!response.ok) {
        throw new Error("Failed to add link");
      }

      const data = await response.json();

      setLinks((previousLinks) => [...previousLinks, data]);

      return data;
    } catch (error) {
      console.error("POST ERROR:", error);
    }
  };

  // =========================
  // DELETE LINK
  // =========================
  const deleteLink = async (id) => {
    try {
      const response = await fetch(`${url}/${id}`, {
        method: "DELETE",
      });

      if (!response.ok) {
        throw new Error("Failed to delete link");
      }

      // Remove deleted card from React state
      setLinks((previousLinks) =>
        previousLinks.filter((link) => link.id !== id),
      );

      console.log("Deleted:", id);
    } catch (error) {
      console.error("DELETE ERROR:", error);
    }
  };

  // =========================
  // START EDIT
  // =========================
  const startEdit = (link) => {
    setEditingLink(link);
  };

  // =========================
  // UPDATE LINK
  // =========================
  const updateLink = async (id, updatedLink) => {
    try {
      const response = await fetch(`${url}/${id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(updatedLink),
      });

      if (!response.ok) {
        throw new Error("Failed to update link");
      }

      const data = await response.json();

      // Replace old link with updated link
      setLinks((previousLinks) =>
        previousLinks.map((link) => (link.id === id ? data : link)),
      );

      // Exit edit mode
      setEditingLink(null);

      console.log("Updated:", data);

      return data;
    } catch (error) {
      console.error("UPDATE ERROR:", error);
    }
  };

  // =========================
  // CANCEL EDIT
  // =========================
  const cancelEdit = () => {
    setEditingLink(null);
  };

  return (
    <LinkUserContext.Provider
      value={{
        links,
        addLink,
        deleteLink,
        startEdit,
        updateLink,
        editingLink,
        cancelEdit,
      }}
    >
      {children}
    </LinkUserContext.Provider>
  );
};

// =========================
// CUSTOM HOOK
// =========================
export const useLinks = () => {
  const context = useContext(LinkUserContext);

  if (!context) {
    throw new Error("useLinks must be used inside LinkUserProvider");
  }

  return context;
};
