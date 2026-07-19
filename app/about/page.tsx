import Link from "next/link";
import Container from "@/components/Container";

function BackButton() {
  return (
    <Link
      href="/"
      className="w-fit rounded-full border border-zinc-900 px-5 py-2.5 text-sm font-medium text-zinc-900 hover:bg-zinc-900 hover:text-white"
    >
      Обратно
    </Link>
  );
}

export default function About() {
  return (
    <section className="py-16">
      <Container>
        <div className="flex flex-col gap-8">
          <h1 className="text-3xl font-semibold tracking-tight text-zinc-900">
            Кто такие Vibe Venture
          </h1>

          <div className="grid gap-8 text-zinc-600 sm:grid-cols-2">
            <p>
              Vibe Venture — венчурная фирма ранней стадии для ИИ-стартапов.
              Мы работаем с командами, которые ещё не привлекали
              институциональный капитал, но уже прошли этап идеи: у них есть
              понятная проблема и по крайней мере черновой прототип или MVP.
            </p>
            <p>
              Наша задача — дать основателям то, что обычно недоступно на
              этом этапе: небольшое финансирование без давления
              фандрайзингом, предметную обратную связь по продукту, помощь
              довести питч до вида, понятного инвесторам, и первые знакомства
              с потенциальными пилотными заказчиками.
            </p>
            <p className="sm:col-span-2">
              Мы работаем с ограниченным числом команд одновременно — это
              позволяет уделять каждой предметное внимание, а не поточно
              обрабатывать заявки.
            </p>
          </div>

          <div>
            <BackButton />
          </div>
        </div>
      </Container>
    </section>
  );
}
