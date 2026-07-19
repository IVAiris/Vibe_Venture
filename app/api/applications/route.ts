import { NextResponse } from "next/server";
import { applicationSchema } from "@/lib/validation";

export async function POST(request: Request) {
  let body: unknown;

  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { ok: false, error: "Не удалось прочитать данные заявки" },
      { status: 400 }
    );
  }

  try {
    const result = applicationSchema.safeParse(body);

    if (!result.success) {
      return NextResponse.json(
        {
          ok: false,
          error: "Проверьте поля формы",
          fieldErrors: result.error.flatten().fieldErrors,
        },
        { status: 400 }
      );
    }

    // Сохранение валидной заявки в SQLite подключается в Фазе 8 —
    // здесь заявка уже прошла единственный источник истины (Zod-схему).

    return NextResponse.json(
      { ok: true, message: "Заявка принята" },
      { status: 200 }
    );
  } catch {
    return NextResponse.json(
      { ok: false, error: "Не удалось обработать заявку, попробуйте позже" },
      { status: 500 }
    );
  }
}
