import './Hero.css'

export default function Hero() {
  return (
    <div className="hero__content">
      <p className="hero__eyebrow">ПРОСТРАНСТВО ДЛЯ НОВОГО</p>
      <h1 className="hero__title">
        Вдохновение
        <br />
        в каждой детали
      </h1>
      <p className="hero__text">
        Откройте коллекцию, где каждая деталь создана для того, чтобы
        вдохновлять на новые идеи и помогать выглядеть уверенно каждый день.
      </p>
      <button className="hero__button" type="button">
        Узнать больше
      </button>
    </div>
  )
}
