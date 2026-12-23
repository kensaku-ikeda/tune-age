type ButtonProps = {
  name: string;
  onClick: () => void;
  disabled: boolean;
};

export default function Button({ name, onClick, disabled }: ButtonProps) {
  return (
    <>
      <button
        className="border rounded-md"
        onClick={onClick}
        disabled={disabled}
      >
        {name}
      </button>
    </>
  );
}
