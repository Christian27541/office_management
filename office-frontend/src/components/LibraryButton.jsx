function LibraryButton({ buttonLabel, buttonAction, style }) {
  return (
    <button onClick={buttonAction} style={style}>
      {buttonLabel}
    </button>
  );
}

export default LibraryButton;
