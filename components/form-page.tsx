import { FormById } from '@/components/form-by-id';
import { pages, type PageId } from '@/lib/forms/registry';

export function FormPage({ page }: { page: PageId }) {
  return (
    <main className="container mx-auto grid gap-6 px-4 py-8 md:grid-cols-2">
      {pages[page].columns.map((column, i) => (
        <div key={i} className="flex flex-col gap-6">
          {column.map((id) => (
            <FormById key={id} id={id} />
          ))}
        </div>
      ))}
    </main>
  );
}
