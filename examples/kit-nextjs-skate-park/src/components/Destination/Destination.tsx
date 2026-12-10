import { Text, RichText, NextImage, Field, RichTextField, ImageField } from '@sitecore-content-sdk/nextjs';

type DestinationFields = {
  Name?: Field<string>;
  Summary?: Field<string>;
  Description?: RichTextField;
  'Hero Image'?: ImageField;
};

type DestinationItem = {
  id: string;
  fields: DestinationFields;
};

type DestinationProps = {
  params: { [key: string]: string };
  fields?: DestinationFields & {
    destinations?: DestinationItem[];
  };
};

export const Default = ({ fields }: DestinationProps) => {
  if (!fields) {
    return (
      <article className="mx-auto w-full max-w-4xl rounded-3xl border-2 border-dashed border-slate-300 bg-slate-50 p-10 text-center text-sm font-medium text-slate-500">
        <span className="is-empty-hint">Destination</span>
      </article>
    );
  }

  return (
    <article className="group mx-auto flex w-full max-w-4xl flex-col overflow-hidden rounded-3xl border border-slate-200/90 border-b-4 border-b-slate-300/90 bg-white shadow-[0_20px_50px_-12px_rgba(15,23,42,0.18),0_8px_16px_-8px_rgba(15,23,42,0.12)] transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_28px_60px_-12px_rgba(15,23,42,0.25)] md:flex-row">
      {fields['Hero Image'] && (
        <div className="relative aspect-[16/10] w-full shrink-0 overflow-hidden bg-slate-100 md:aspect-auto md:w-5/12">
          <NextImage
            field={fields['Hero Image']}
            width={800}
            height={600}
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
        </div>
      )}
      <div className="flex flex-1 flex-col justify-center space-y-4 p-8 md:p-10">
        <Text
          tag="h3"
          field={fields.Name}
          className="text-5xl font-bold tracking-tight text-slate-900 md:text-6xl"
        />
        <Text
          tag="p"
          field={fields.Summary}
          className="text-xl font-medium leading-relaxed text-sky-700 md:text-2xl"
        />
        <RichText
          field={fields.Description}
          className="text-lg leading-relaxed text-slate-600 md:text-xl [&>p]:mb-3 last:[&>p]:mb-0"
        />
      </div>
    </article>
  );
};

export const Grid = ({ fields }: DestinationProps) => {
  const items = fields?.destinations ?? [];
  if (!items.length) {
    return (
      <section className="destination-grid">
        <span className="is-empty-hint">Destination Grid</span>
      </section>
    );
  }

  return (
    <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
      {items.map((item) => (
        <Default key={item.id} params={{}} fields={item.fields} />
      ))}
    </section>
  );
};
