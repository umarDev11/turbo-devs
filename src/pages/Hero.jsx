
const Hero = () => {
  return (
    <section id="hero">
      <div className="container">
        <div className="hero">

          <div className="hero-update">
            <h5>Обновление!</h5>
            <p>
              Здесь могут появиться новые вакансии
            </p>
            <button>→</button>
          </div>

          <div className="hero-content">
            <h1>
              ДОБРО ПОЖАЛОВАТЬ В
              <span>TURBO DEVS</span>
            </h1>
            <p>
              Мы создаём инновационные решения для вашего бизнеса!
            </p>
            <button className="hero-btn-1">
                ▶ Посмотреть презентацию
            </button>
            <button className="hero-btn-2">
                Связаться с нами Umar
            </button>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Hero;
