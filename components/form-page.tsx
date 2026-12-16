import { FormById } from '@/components/form-by-id';
import { pages, type PageId } from '@/lib/forms/registry';

/** The page's forms in two columns. */
export function FormPage({ page }: { page: PageId }) {
  return (
    <main className="mx-auto grid w-full max-w-6xl flex-1 content-start gap-4 p-4 md:grid-cols-2 md:p-6">
      {pages[page].columns.map((column, i) => (
        <div key={i} className="flex flex-col gap-4">
          {column.map((id) => (
            <FormById key={id} id={id} />
          ))}
        </div>
      ))}
    </main>
  );
}
