import { FiSearch } from "react-icons/fi";
const Header = () => {
    return (
        <div className="bg-[#1E1B4B] text-white px-6 py-3 flex justify-between items-center">
        <h1 className="font-medium">Workspace 1</h1>
  
        <div className="flex items-center gap-4">
          <div className="bg-white/10 px-3 py-1 rounded flex items-center gap-2">
            <FiSearch size={14} />
            <input
              placeholder="Search..."
              className="bg-transparent outline-none text-sm"
            />
          </div>
  
          <div className="bg-white text-black w-8 h-8 rounded-full flex items-center justify-center text-sm">
            AP
          </div>
        </div>
      </div>
    );
  };
  
  export default Header;