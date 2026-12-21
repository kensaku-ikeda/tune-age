type ButtonProps = {
  name: string;
};

export default function Button({ name }: ButtonProps) {
  return (
    <>
      <button className="border rounded-md">{name}</button>
    </>
  );
}
