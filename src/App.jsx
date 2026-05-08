import { useState } from "react";

export default function App() {
  const [area, setArea] = useState(100);
  const [yieldPerHa, setYieldPerHa] = useState(5);

  const [zone, setZone] = useState("steppe");
  const [season, setSeason] = useState("summer");
  const [degradation, setDegradation] = useState("medium");
  const [animal, setAnimal] = useState("sheep");

  // 🌍 ПРИРОДНЫЕ ЗОНЫ КАЗАХСТАНА
  const zoneCoeff = {
    steppe: 0.65,
    semiDesert: 0.5,
    desert: 0.35,
    mountain: 0.6,
  };

  // 🌦 СЕЗОННОСТЬ ПАСТБИЩ
  const seasonCoeff = {
    spring: 1.2,
    summer: 1.0,
    autumn: 0.8,
    winter: 0.25,
  };

  // 🌱 СТЕПЕНЬ ДЕГРАДАЦИИ ПАСТБИЩ
  const degradationCoeff = {
    low: 1.0,
    medium: 0.7,
    high: 0.4,
  };

  // 🐑 ПОТРЕБНОСТЬ ЖИВОТНЫХ (корм.ед/сутки)
  const animalNeed = {
    sheep: 1.0,
    cattle: 6.5,
    horse: 8.0,
    camel: 7.0,
  };

  // ⚖ КОЭФФИЦИЕНТ ИСПОЛЬЗОВАНИЯ ПАСТБИЩА
  // показывает, какая часть травостоя реально используется
  const utilizationCoeff = 0.55;

  // 📌 РАСЧЁТ КОРМОЁМКОСТИ
  const totalFeed =
    area *
    yieldPerHa *
    zoneCoeff[zone] *
    seasonCoeff[season] *
    degradationCoeff[degradation] *
    utilizationCoeff;

  // 📌 ОДНО ЖИВОТНОЕ: НА СКОЛЬКО ДНЕЙ ХВАТИТ КОРМА
  const daysForAnimal = totalFeed / animalNeed[animal];

  return (
    <div style={{ padding: 20, fontFamily: "Arial", maxWidth: 800 }}>
      <h2>🌾 Калькулятор кормоемкости пастбищ (Казахстан)</h2>

      <hr />

      {/* 🌍 Площадь */}
      <div>
        <h4>📍 Площадь пастбища (S, га)</h4>
        <p>Общая площадь пастбищного участка.</p>
        <input
          type="number"
          value={area}
          onChange={(e) => setArea(+e.target.value)}
        />
      </div>

      {/* 🌱 Урожайность */}
      <div>
        <h4>🌱 Урожайность (Y, ц/га)</h4>
        <p>
          Определяется методом укосов (1 м² → пересчёт на 1 га). Показывает
          количество кормовой массы.
        </p>
        <input
          type="number"
          value={yieldPerHa}
          onChange={(e) => setYieldPerHa(+e.target.value)}
        />
      </div>

      {/* 🌍 Зона */}
      <div>
        <h4>🌍 Природная зона Казахстана (Kz)</h4>
        <p>Учитывает климат и продуктивность территории.</p>
        <select value={zone} onChange={(e) => setZone(e.target.value)}>
          <option value="steppe">Степь</option>
          <option value="semiDesert">Полупустыня</option>
          <option value="desert">Пустыня</option>
          <option value="mountain">Горные пастбища</option>
        </select>
      </div>

      {/* 🌦 Сезон */}
      <div>
        <h4>🌦 Сезон (Ks)</h4>
        <p>Отражает сезонную динамику травостоя в Казахстане.</p>
        <select value={season} onChange={(e) => setSeason(e.target.value)}>
          <option value="spring">Весна (максимум биомассы)</option>
          <option value="summer">Лето</option>
          <option value="autumn">Осень</option>
          <option value="winter">Зима (минимум)</option>
        </select>
      </div>

      {/* 🌱 Деградация */}
      <div>
        <h4>🌱 Состояние пастбища (Kd)</h4>
        <p>Показывает степень деградации растительного покрова.</p>
        <select
          value={degradation}
          onChange={(e) => setDegradation(e.target.value)}
        >
          <option value="low">Слабая деградация</option>
          <option value="medium">Средняя деградация</option>
          <option value="high">Сильная деградация</option>
        </select>
      </div>

      {/* 🐑 Животные */}
      <div>
        <h4>🐄 Вид животных (потребность P)</h4>
        <p>Норма потребления кормовых единиц в сутки.</p>
        <select value={animal} onChange={(e) => setAnimal(e.target.value)}>
          <option value="sheep">Овца (~1 корм.ед/сут)</option>
          <option value="cattle">КРС (~6.5 корм.ед/сут)</option>
          <option value="horse">Лошадь (~8 корм.ед/сут)</option>
          <option value="camel">Верблюд (~7 корм.ед/сут)</option>
        </select>
      </div>

      <hr />

      {/* 📊 РЕЗУЛЬТАТ */}
      <h3>📊 Результаты расчёта</h3>

      <p>
        🌿 Общая кормовая масса:{" "}
        <b>{totalFeed.toFixed(2)} корм. ед.</b>
      </p>

      <p>
        🐑 Обеспеченность одной головы:{" "}
        <b>{daysForAnimal.toFixed(1)} дней</b>
      </p>

      <hr />

      {/* 📘 ПОЯСНЕНИЕ МОДЕЛИ */}
      <h4>📘 Методическая основа</h4>
      <p>
        Расчёт основан на модели кормоемкости пастбищ Казахстана с учётом:
      </p>
      <ul>
        <li>природно-климатической зоны</li>
        <li>сезонности травостоя</li>
        <li>уровня деградации пастбищ</li>
        <li>коэффициента использования травостоя</li>
        <li>норм кормовых потребностей животных</li>
      </ul>
    </div>
  );
}