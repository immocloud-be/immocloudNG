import { createClient } from "@/utils/supabase/server";
import { cookies } from "next/headers";

type Todo = {
  id: number | string;
  name: string;
};

export default async function Page() {
  const cookieStore = await cookies();
  const supabase = createClient(cookieStore);

  const { data: todos } = await supabase.from("todos").select();

  return (
    <main className="p-8">
      <h1 className="mb-4 text-2xl font-semibold">Todos</h1>
      <ul className="list-disc pl-5">
        {(todos as Todo[] | null)?.map((todo) => (
          <li key={todo.id}>{todo.name}</li>
        ))}
      </ul>
    </main>
  );
}
