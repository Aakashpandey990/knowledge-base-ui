const Button = ({ children, onClick }) => {
    return (
      <button
        onClick={onClick}
        className="bg-[#4F46E5] text-white px-4 py-2 rounded text-sm"
      >
        {children}
      </button>
    );
  };
  
  export default Button;