import Link from "next/link";
import Container from "@/components/Container";

const badges = [
  "Микрогрант до $15,000",
  "До 10 команд в потоке",
  "Экспертный разбор продукта",
];

const perks = [
  {
    title: "Микрогрант до $15,000",
    text: "Безвозмездное финансирование на продолжение валидации и разработки — без необходимости закрывать раунд на самом раннем и самом уязвимом этапе.",
  },
  {
    title: "Разбор продукта с экспертами",
    text: "Предметный разбор проблемы, решения и текущего прототипа — что работает, что стоит пересобрать до следующего шага.",
  },
  {
    title: "Помощь с питчем",
    text: "Доводим материалы проекта до вида, понятного инвесторам и партнёрам — без универсальных шаблонов, под ваш конкретный кейс.",
  },
  {
    title: "Первые пилотные интро",
    text: "Знакомим с потенциальными пилотными заказчиками и партнёрами для первой тестовой сделки — той самой, которая подтверждает спрос.",
  },
];

const faqs = [
  {
    q: "На какой стадии можно подавать заявку?",
    a: "Начиная с валидированной проблемы и чернового прототипа. Полностью готовый продукт не обязателен — подойдёт MVP или ранняя версия, но нужно понимание, что вы решаете и для кого.",
  },
  {
    q: "Нужен ли готовый продукт или демо?",
    a: "Нет, это не обязательное условие. Ссылка на демо или репозиторий в форме — по желанию, но она усиливает заявку.",
  },
  {
    q: "Какой размер микрогранта?",
    a: "До $15,000 на команду — это финансирование помогает продолжить валидацию и разработку без давления фандрайзингом.",
  },
  {
    q: "Сколько команд вы отбираете?",
    a: "Мы работаем с ограниченным числом команд одновременно — до 10 в потоке, чтобы уделять каждой предметное внимание.",
  },
  {
    q: "Что происходит после отправки заявки?",
    a: "Мы рассматриваем заявку и связываемся с командой по указанному контакту с результатом отбора.",
  },
  {
    q: "Обязательно ли уже иметь зарегистрированную компанию?",
    a: "Нет. Мы работаем с командами и на стадии до формальной регистрации — важна проблема, команда и первый прототип, а не юридическая форма.",
  },
];

export default function Home() {
  return (
    <>
      {/* Hero */}
      <section id="hero" className="py-16">
        <Container>
          <div className="grid gap-10 md:grid-cols-2 md:items-center">
            <div className="flex flex-col gap-6">
              <h1 className="text-4xl font-semibold tracking-tight text-zinc-900">
                Vibe Venture — ранний капитал и экспертиза для ИИ-стартапов
              </h1>
              <p className="text-lg text-zinc-600">
                Мы поддерживаем команды с валидированной проблемой и первым
                прототипом или MVP: даём микрогрант, разбираем продукт,
                помогаем упаковать питч и находим первые пилотные интро.
              </p>

              <div className="flex flex-wrap gap-2">
                {badges.map((badge) => (
                  <span
                    key={badge}
                    className="rounded-full border border-zinc-300 px-3 py-1 text-sm text-zinc-700"
                  >
                    {badge}
                  </span>
                ))}
              </div>

              <Link
                href="#forma"
                className="w-fit rounded-full border border-zinc-900 px-5 py-2.5 text-sm font-medium text-zinc-900 hover:bg-zinc-900 hover:text-white"
              >
                Оставить заявку
              </Link>
            </div>

            <div className="flex aspect-square items-center justify-center rounded-2xl border border-dashed border-zinc-300 text-zinc-300">
              <span className="text-sm">Изображение</span>
            </div>
          </div>
        </Container>
      </section>

      {/* О нас (тизер) */}
      <section id="o-nas" className="border-t border-zinc-200 bg-amber-50 py-16">
        <Container>
          <div className="flex flex-col gap-4 rounded-2xl border border-zinc-200 bg-white p-8 sm:flex-row sm:items-start sm:justify-between sm:gap-8">
            <div className="flex flex-col gap-3">
              <h2 className="text-2xl font-semibold text-zinc-900">
                О Vibe Venture
              </h2>
              <p className="max-w-xl text-zinc-600">
                Работаем с ИИ-стартапами на самой ранней стадии: от
                валидированной проблемы до первого прототипа.
              </p>
            </div>
            <Link
              href="/about"
              className="w-fit shrink-0 rounded-full border border-zinc-900 px-5 py-2.5 text-sm font-medium text-zinc-900 hover:bg-zinc-900 hover:text-white"
            >
              О компании
            </Link>
          </div>
        </Container>
      </section>

      {/* Плюсы */}
      <section id="plusy" className="border-t border-zinc-200 py-16">
        <Container>
          <h2 className="mb-8 text-2xl font-semibold text-zinc-900">
            Что вы получаете
          </h2>
          <div className="divide-y divide-zinc-200 rounded-2xl border border-zinc-200">
            {perks.map((perk) => (
              <div
                key={perk.title}
                className="flex flex-col gap-2 p-6 sm:flex-row sm:gap-8"
              >
                <h3 className="w-full shrink-0 font-medium text-zinc-900 sm:w-56">
                  {perk.title}
                </h3>
                <p className="text-zinc-600">{perk.text}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* Вопросы (FAQ) */}
      <section id="voprosy" className="border-t border-zinc-200 bg-amber-50 py-16">
        <Container>
          <h2 className="mb-8 text-2xl font-semibold text-zinc-900">
            Частые вопросы
          </h2>
          <div className="divide-y divide-zinc-200 rounded-2xl border border-zinc-200 bg-white">
            {faqs.map((faq) => (
              <div
                key={faq.q}
                className="flex flex-col gap-2 p-6 sm:flex-row sm:gap-8"
              >
                <h3 className="w-full shrink-0 font-medium text-zinc-900 sm:w-64">
                  {faq.q}
                </h3>
                <p className="text-zinc-600">{faq.a}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* Форма */}
      <section id="forma" className="border-t border-zinc-200 py-16">
        <Container>
          <div className="rounded-2xl border border-zinc-200 p-8">
            <h2 className="text-2xl font-semibold text-zinc-900">
              Заявка на первичный отбор
            </h2>
            <p className="mt-2 text-zinc-600">
              Заполните форму — мы рассмотрим заявку и свяжемся с вами по
              указанному контакту.
            </p>

            <form className="mt-8 flex flex-col gap-4">
              <div className="flex flex-col gap-1">
                <label className="text-sm text-zinc-700">
                  Имя основателя *
                </label>
                <input
                  disabled
                  className="rounded-lg border border-zinc-300 px-4 py-2.5 text-zinc-900 disabled:bg-zinc-50"
                />
              </div>

              <div className="flex flex-col gap-1">
                <label className="text-sm text-zinc-700">
                  Контакт для связи — email или телефон *
                </label>
                <input
                  disabled
                  className="rounded-lg border border-zinc-300 px-4 py-2.5 text-zinc-900 disabled:bg-zinc-50"
                />
              </div>

              <div className="flex flex-col gap-1">
                <label className="text-sm text-zinc-700">
                  Название проекта *
                </label>
                <input
                  disabled
                  className="rounded-lg border border-zinc-300 px-4 py-2.5 text-zinc-900 disabled:bg-zinc-50"
                />
              </div>

              <div className="flex flex-col gap-1">
                <label className="text-sm text-zinc-700">
                  Стадия проекта *
                </label>
                <select
                  disabled
                  className="rounded-lg border border-zinc-300 px-4 py-2.5 text-zinc-900 disabled:bg-zinc-50"
                >
                  <option>Идея</option>
                  <option>Есть прототип</option>
                  <option>Есть MVP</option>
                  <option>Есть первые пользователи</option>
                </select>
              </div>

              <div className="flex flex-col gap-1">
                <label className="text-sm text-zinc-700">
                  Кратко опишите проблему, которую решаете *
                </label>
                <textarea
                  disabled
                  rows={4}
                  className="rounded-lg border border-zinc-300 px-4 py-2.5 text-zinc-900 disabled:bg-zinc-50"
                />
              </div>

              <div className="flex flex-col gap-1">
                <label className="text-sm text-zinc-700">
                  Ссылка на демо или репозиторий
                </label>
                <input
                  disabled
                  className="rounded-lg border border-zinc-300 px-4 py-2.5 text-zinc-900 disabled:bg-zinc-50"
                />
              </div>

              <button
                type="button"
                disabled
                className="mt-2 w-fit rounded-full bg-amber-400 px-6 py-2.5 text-sm font-medium text-zinc-900 disabled:opacity-70"
              >
                Отправить заявку
              </button>
            </form>
          </div>
        </Container>
      </section>
    </>
  );
}
