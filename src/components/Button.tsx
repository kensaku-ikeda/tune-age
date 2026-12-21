type ButtonProps = {
  name: string;
};

export default function Button({ name }: ButtonProps) {

  function ButtonEvent() {
    console.log("ボタンがクリックされました");
  }

  return (
    <>
      <button className="border rounded-md" onClick={ButtonEvent}>{name}</button>
    </>
  );
}
