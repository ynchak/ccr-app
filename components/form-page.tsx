import { FormById } from '@/components/form-by-id';
import { pages, type PageId } from '@/lib/forms/registry';

export function FormPage({ page }: { page: PageId }) {
  return (
    <main className="container mx-auto grid gap-4 px-4 py-6 md:grid-cols-2 lg:gap-5">
      {pages[page].columns.map((column, i) => (
        <div key={i} className="flex flex-col gap-4 lg:gap-5">
          {column.map((id) => (
            <FormById key={id} id={id} />
          ))}
        </div>
      ))}
    </main>
  );
}
