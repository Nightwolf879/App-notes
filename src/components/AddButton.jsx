function AddButton({ onClick }) {
  return (
    <button className="add-button" onClick={onClick} aria-label="Add note">
      +
    </button>
  );
}

export default AddButton;