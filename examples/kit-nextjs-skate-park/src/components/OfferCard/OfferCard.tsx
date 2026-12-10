import { Text, RichText, DateField, Field, RichTextField, Page } from '@sitecore-content-sdk/nextjs';
import { useTranslations } from 'next-intl';

type DestinationField =
    | Field<string>
    | {
        name?: string;
        displayName?: string;
    };

type OfferCardProps = {
    params: { [key: string]: string };
    page?: Page;
    fields?: {
        title?: Field<string>;
        Destination?: DestinationField;
        Discount?: Field<string>;
        'Valid from'?: Field<string>;
        'Valid until'?: Field<string>;
        Terms?: RichTextField;
    };
};

const renderDestination = (destination?: DestinationField, className = '') => {
    if (!destination) return null;
    if ('value' in destination) {
        return <Text tag="span" field={destination} className={className} />;
    }
    const label = destination.displayName ?? destination.name;
    return label ? <span className={className}>{label}</span> : null;
};

export const Default = ({ params, page, fields }: OfferCardProps) => {
    const t = useTranslations(page?.siteName);

    if (!fields) {
        return (
            <article className="mx-auto w-full max-w-4xl rounded-3xl border-2 border-dashed border-slate-300 bg-slate-50 p-10 text-center text-base font-medium text-slate-500">
                <span className="is-empty-hint">OfferCard</span>
            </article>
        );
    }

    const badge = params?.ShowDiscountBadge === '1';

    return (
        <article className="mx-auto w-full max-w-4xl rounded-3xl border border-slate-200/90 border-b-4 border-b-slate-300/90 bg-white p-8 shadow-[0_20px_50px_-12px_rgba(15,23,42,0.18),0_8px_16px_-8px_rgba(15,23,42,0.12)] transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_28px_60px_-12px_rgba(15,23,42,0.25)] md:p-10">
            <div className="flex flex-wrap items-center justify-between gap-4">
                <div className="text-sm font-bold uppercase tracking-[0.2em] text-sky-700 md:text-base">
                    {renderDestination(fields.Destination)}
                </div>

                {badge && (
                    <span className="rounded-full bg-slate-900 px-4 py-1.5 text-sm font-bold tracking-wide text-white">
                        {fields.Discount?.value ? `-${fields.Discount.value}%` : '-20%'}
                    </span>
                )}
            </div>

            <div className="mt-5 flex flex-wrap items-baseline justify-between gap-6">
                <Text
                    tag="h3"
                    field={fields.title}
                    className="text-4xl font-bold tracking-tight text-slate-900 md:text-5xl"
                />
                {fields.Discount && (
                    <span className="shrink-0 text-4xl font-extrabold text-sky-700 md:text-5xl">
                        <Text tag="span" field={fields.Discount} />%
                    </span>
                )}
            </div>

            {(fields['Valid from'] || fields['Valid until']) && (
                <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-2 text-base font-medium text-slate-600 md:text-lg">
                    {fields['Valid from'] && (
                        <span suppressHydrationWarning>
                            {t('FromPrice')} <DateField field={fields['Valid from']} />
                        </span>
                    )}
                    {fields['Valid from'] && fields['Valid until'] && (
                        <span className="text-slate-300">•</span>
                    )}
                    {fields['Valid until'] && (
                        <span suppressHydrationWarning>
                            {t('ValidUntil')} <DateField field={fields['Valid until']} />
                        </span>
                    )}
                </div>
            )}

            {fields.Terms && (
                <RichText
                    field={fields.Terms}
                    className="mt-6 border-t border-slate-100 pt-6 text-base leading-relaxed text-slate-600 md:text-lg [&>p]:mb-2 last:[&>p]:mb-0"
                />
            )}
        </article>
    );
};

export const Compact = ({ params, fields }: OfferCardProps) => {
    if (!fields) {
        return (
            <article className="mx-auto w-full max-w-4xl rounded-3xl border-2 border-dashed border-slate-300 bg-slate-50 p-6 text-center text-base font-medium text-slate-500">
                <span className="is-empty-hint">OfferCard (Compact)</span>
            </article>
        );
    }

    const badge = params?.ShowDiscountBadge === '1';

    return (
        <article className="mx-auto flex w-full max-w-4xl items-center justify-between gap-6 rounded-3xl border border-slate-200/90 border-b-4 border-b-slate-300/90 bg-white px-8 py-6 shadow-[0_20px_50px_-12px_rgba(15,23,42,0.16),0_8px_16px_-8px_rgba(15,23,42,0.10)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_28px_60px_-12px_rgba(15,23,42,0.22)]">
            <div className="min-w-0">
                {fields.Destination && (
                    <div className="text-xs font-bold uppercase tracking-[0.2em] text-sky-700 md:text-sm">
                        {renderDestination(fields.Destination)}
                    </div>
                )}
                <Text
                    tag="strong"
                    field={fields.title}
                    className="mt-1 block truncate text-2xl font-bold tracking-tight text-slate-900 md:text-3xl"
                />
            </div>

            <div className="flex shrink-0 items-center gap-4">
                {badge && (
                    <span className="rounded-full bg-slate-900 px-4 py-1.5 text-sm font-bold text-white">
                        {fields.Discount?.value ? `-${fields.Discount.value}%` : '-20%'}
                    </span>
                )}
                {fields.Discount && !badge && (
                    <span className="text-2xl font-extrabold text-sky-700 md:text-3xl">
                        <Text tag="span" field={fields.Discount} />%
                    </span>
                )}
            </div>
        </article>
    );
};