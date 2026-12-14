import { FormById } from '@/components/form-by-id';
import { pages, type PageId } from '@/lib/forms/registry';

export function FormPage({ page }: { page: PageId }) {
  const { title, description, columns } = pages[page];
  return (
    <main className="container mx-auto px-4 pt-10 pb-16">
      <div className="mb-8 px-1">
        <h1 className="text-gradient text-3xl font-semibold tracking-tight sm:text-4xl">{title}</h1>
        <p className="mt-2 text-muted-foreground">{description}</p>
      </div>
      <div className="grid gap-6 md:grid-cols-2">
        {columns.map((column, i) => (
          <div key={i} className="flex flex-col gap-6">
            {column.map((id) => (
              <FormById key={id} id={id} />
            ))}
          </div>
        ))}
      </div>
    </main>
  );
}
