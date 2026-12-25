const currentYear = new Date().getFullYear();

export default function BirthYearAge() {
  const birthYears = [];
  const historyAges = [];

  let Years = 1940;
  let curAges = 10;
  let maxAges = 60;

  for (let year = Years; year <= currentYear; year++) {
    birthYears.push(year);
  }

  for (let age = curAges; age <= maxAges; age++) {
    historyAges.push(age);
  }

  const birthYearsOptions = birthYears.map((birthYear) => {
    return (
      <option key={birthYear} value={birthYear}>
        {birthYear}年
      </option>
    );
  });

  const historyAgesOptions = historyAges.map((historyAges) => {
    return (
      <option key={historyAges} value={historyAges}>
        {historyAges}歳から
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
          {historyAgesOptions}
        </select>
      </div>
    </>
  );
}
