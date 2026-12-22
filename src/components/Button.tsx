type ButtonProps = {
  name: string;
  click: () => void;
};

export default function Button({ name, click }: ButtonProps) {
  return (
    <>
      <button className="border rounded-md" onClick={click}>{name}</button>
    </>
  );
}
