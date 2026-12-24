const currentYear = new Date().getFullYear();

export default function BirthYearAge() {
  const birthYears = [];

  let i = 0;
  let Years = 1940;

  while (Years <= currentYear) {
    birthYears[i] = Years;
    Years += 1;
    i++;
  }

  const birthYearsOptions = birthYears.map((birthYear) => {
    return (
      <option key={birthYear} value={birthYear}>
        {birthYear}年
      </option>
    );
  });

  return (
    <>
      <div className="flex">
        <h2>生まれた年</h2>
        <select name="Age" id="">
          {birthYearsOptions}
        </select>

        <h2>何歳から振り返るか</h2>
        <select name="" id="">
          <option value=""></option>
        </select>
      </div>
    </>
  );
}
