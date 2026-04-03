import { useState } from "react";

const Modal = ({ open, close, onCreate }) => {
  const [name, setName] = useState("");
  const [desc, setDesc] = useState("");

  const handleCreate = () => {
    if (!name.trim()) return;

    const newItem = {
      title: name,
      desc: desc || "No description",
      date: new Date().toLocaleDateString(),
    };

    onCreate(newItem);
    close();

    setName("");
    setDesc("");
  };

  return (
    <>
      {/* OVERLAY */}
      <div
        onClick={close}
        className={`fixed inset-0 bg-black/20 z-40 ${
          open ? "opacity-100 visible" : "opacity-0 invisible"
        }`}
      />

      {/* RIGHT MODAL */}
      <div
        className={`fixed top-0 right-0 h-full w-[420px] bg-white z-50 shadow-xl 
        transform transition-transform duration-300
        ${open ? "translate-x-0" : "translate-x-full"}`}
      >
        {/* HEADER */}
        <div className="flex justify-between px-6 py-4 border-b">
          <h2 className="font-semibold text-lg">
            Create New Knowledge Base
          </h2>
          <button onClick={close}>✕</button>
        </div>

        {/* BODY */}
        <div className="p-6 space-y-4">
          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Name"
            className="w-full border p-2 rounded"
          />

          <textarea
            value={desc}
            onChange={(e) => setDesc(e.target.value)}
            placeholder="Description"
            className="w-full border p-2 rounded"
          />
        </div>

        {/* FOOTER */}
        <div className="absolute bottom-0 w-full p-4 border-t flex justify-end gap-3">
          <button onClick={close}>Cancel</button>

          <button
            onClick={handleCreate}
            className="bg-[#4F46E5] text-white px-4 py-2 rounded"
          >
            Create
          </button>
        </div>
      </div>
    </>
  );
};

export default Modal;