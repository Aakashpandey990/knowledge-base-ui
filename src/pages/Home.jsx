import { useState } from "react";
import Sidebar from "../components/Sidebar";
import Header from "../components/Header";
import Card from "../components/Card";
import Button from "../components/Button";
import Modal from "../components/Modal";
import { FiSearch } from "react-icons/fi";

const Home = () => {
  const [open, setOpen] = useState(false);
  const [data, setData] = useState([]);

  return (
    <div className="flex h-screen bg-[#F9FAFB]">

      <Sidebar />

      <div className="flex-1 flex flex-col">

        <Header />

        <div className="p-6">

          {/* TOP SECTION */}
          <div className="flex justify-between items-center mb-4">
            <h1 className="text-lg font-semibold">Knowledge Base</h1>

            <div className="flex gap-3">
              <div className="border px-3 py-1 rounded flex items-center gap-2">
                <FiSearch size={14} />
                <input placeholder="Search..." className="outline-none" />
              </div>

              <Button onClick={() => setOpen(true)}>
                + Create New
              </Button>
            </div>
          </div>

          {/* CARDS */}
          {data.length === 0 ? (
            <div className="flex justify-center items-center h-64 text-gray-400">
              No Knowledge Base Found
            </div>
          ) : (
            <div className="grid grid-cols-3 gap-4">
              {data.map((item, i) => (
                <Card key={i} {...item} />
              ))}
            </div>
          )}

          {/* FOOTER */}
          <div className="flex justify-between mt-6 text-xs text-gray-500">
            <p>{data.length} rows</p>

            <div className="flex gap-4 items-center">
              <p>Rows per page: 10</p>
              <p>page 1 of 1</p>
            </div>
          </div>

        </div>
      </div>

      {/* MODAL */}
      <Modal
        open={open}
        close={() => setOpen(false)}
        onCreate={(item) => setData((prev) => [...prev, item])}
      />
    </div>
  );
};

export default Home;