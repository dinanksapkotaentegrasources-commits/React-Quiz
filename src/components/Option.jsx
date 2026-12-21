function Option({ text, status, disabled, onSelect }) {
  return (
    <button
      className={`option ${status}`}
      disabled={disabled}
      onClick={onSelect}
    >
      {text}
    </button>
  );
}

export default Option;