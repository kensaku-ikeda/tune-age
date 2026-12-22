type ButtonProps = {
  name: string;
  onClick: () => void;
};

export default function Button({ name, onClick }: ButtonProps) {
  return (
    <>
      <button className="border rounded-md" onClick={onClick}>{name}</button>
    </>
  );
}
