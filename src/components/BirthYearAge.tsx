const currentYear = new Date().getFullYear();

type BirthYearAgeProps = {
  birthYear: string;
  onBirthYearChange: (setBirthYear: string) => void;
  historyAge: string;
  onHistoryAgeChange: (setHistoryAge: string) => void;
};

export default function BirthYearAge({
  birthYear,
  onBirthYearChange,
  historyAge,
  onHistoryAgeChange,
}: BirthYearAgeProps) {
  const currentAge = currentYear - Number(birthYear);

  // 生まれ年の配列と選択肢を作成
  const birthYears = [];
  const startYear = 1940;

  for (let year = startYear; year <= currentYear; year++) {
    birthYears.push(year);
  }

  const birthYearsOptions = birthYears.map((year) => (
    <option key={year} value={year}>
      {year}年
    </option>
  ));

  // 振り返り年齢の配列と選択肢を作成
  const historyAges = [];
  const startAge = 10;
  const maxAge = 60;

  for (let age = startAge; age <= maxAge; age++) {
    historyAges.push(age);
  }

  const historyAgesOptions = historyAges.map((age) => (
    <option key={age} value={age}>
      {age}歳から
    </option>
  ));

  // タイムラインに表示する年齢と選択した年を作成
  const timelineAges = [];

  if (birthYear !== "" && historyAge !== "") {
    for (let age = Number(historyAge); age <= currentAge; age++) {
      timelineAges.push(age);
    }
  }

  const displayTimeAges = timelineAges.map((age) => (
    <span key={age}>
      {age}歳 {Number(birthYear) + age}年
    </span>
  ));

  return (
    <>
      <div className="flex">
        <h2>生まれた年</h2>
        <select
          name="Age"
          id=""
          value={birthYear}
          onChange={(e) => onBirthYearChange(e.target.value)}
        >
          <option value=""></option>
          {birthYearsOptions}
        </select>

        <h2>何歳から振り返るか</h2>
        <select
          name=""
          id=""
          value={historyAge}
          onChange={(e) => onHistoryAgeChange(e.target.value)}
        >
          <option value=""></option>
          {historyAgesOptions}
        </select>
        <h2 className="flex flex-col">{displayTimeAges}</h2>
      </div>
    </>
  );
}
