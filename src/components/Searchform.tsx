type SearchFormProps = {
  inputValue: string;
  onInputChange: (setInput: string) => void;
};

export default function Searchform({
  inputValue,
  onInputChange,
}: SearchFormProps) {
  return (
    <>
      <input
        className="border"
        type="search"
        value={inputValue}
        onChange={(e) => onInputChange(e.target.value)}
      />
    </>
  );
}
