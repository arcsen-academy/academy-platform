import { Field } from '@sitecore-content-sdk/nextjs';

type FAQProps = {
  fields?: {
    Question: Field<string>;
    Answer: Field<string>;
  };
};

export const Default = ({ fields }: FAQProps) => {
  if (!fields?.Question?.value) {
    return null;
  }

  return (
    <section className="mx-auto max-w-3xl px-4 py-6">
      <details className="rounded-lg border p-4">
        <summary className="cursor-pointer font-medium">
          {fields.Question.value}
        </summary>

        <p className="mt-4 text-gray-700">
          {fields.Answer?.value}
        </p>
      </details>
    </section>
  );
};