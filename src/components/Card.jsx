import { FiMoreVertical } from "react-icons/fi";

const Card = ({ title, desc, date }) => {
  return (
    <div className="bg-white border border-gray-200 rounded-lg p-4">
      <div className="flex justify-between">
        <h3 className="text-sm font-medium">{title}</h3>
        <FiMoreVertical />
      </div>

      <p className="text-xs text-gray-500 mt-2">
        {desc}
      </p>

      <p className="text-xs text-gray-400 mt-4">
        Created On: {date}
      </p>
    </div>
  );
};

export default Card;