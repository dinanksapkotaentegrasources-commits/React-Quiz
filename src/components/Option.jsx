const statusStyles = {
  "": "border-gray-300 bg-gray-100 enabled:hover:border-indigo-600",
  correct: "border-green-500 bg-green-100",
  wrong: "border-red-500 bg-red-100",
};

function Option({ text, status, disabled, onSelect }) {
  return (
    <button
      disabled={disabled}
      onClick={onSelect}
      className={`mb-3 block w-full cursor-pointer rounded-lg border-2 px-4 py-3.5 text-left text-base transition-colors disabled:cursor-not-allowed ${statusStyles[status]}`}
    >
      {text}
    </button>
  );
}

export default Option;