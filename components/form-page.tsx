import { FormById } from '@/components/form-by-id';
import { pages, type PageId } from '@/lib/forms/registry';

/** Content panel floating over the window background, with the page's forms in two columns. */
export function FormPage({ page }: { page: PageId }) {
  return (
    <main className="mx-auto w-full max-w-[1440px] flex-1 rounded-2xl bg-background shadow-e2 ring-1 ring-hairline">
      <div className="grid gap-3 p-3 md:grid-cols-2 md:px-6 lg:gap-4 lg:px-16 lg:py-5 xl:px-32">
        {pages[page].columns.map((column, i) => (
          <div key={i} className="flex flex-col gap-3 lg:gap-4">
            {column.map((id) => (
              <FormById key={id} id={id} />
            ))}
          </div>
        ))}
      </div>
    </main>
  );
}
