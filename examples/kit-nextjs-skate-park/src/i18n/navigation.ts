import { createNavigation } from 'next-intl/navigation';
import { routing } from './routing';

// Locale-aware navigation helpers (next-intl App Router pattern).
// Its Link keeps the visitor in the current locale: on /ar-EG pages an internal
// Sitecore href such as "/about-us" is rendered as "/ar-EG/about-us",
// while English stays unprefixed (localePrefix: 'as-needed' in routing.ts).
export const { Link } = createNavigation(routing);
