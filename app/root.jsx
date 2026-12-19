import {
  Links,
  Meta,
  Outlet,
  Scripts,
  ScrollRestoration,
  useFetcher,
  useLoaderData,
  useNavigation,
  useRouteError,
} from '@remix-run/react';
import { createCookieSessionStorage, json } from '@remix-run/cloudflare';
import { ThemeProvider, themeStyles } from '~/components/theme-provider';
import InterVariable from '@fontsource-variable/inter/files/inter-latin-wght-normal.woff2';
import { useEffect } from 'react';
import { Error } from '~/layouts/error';
import { VisuallyHidden } from '~/components/visually-hidden';
import { Navbar } from '~/layouts/navbar';
import { Progress } from '~/components/progress';
import { getAlternateLinks } from '~/i18n/links';
import { localeMeta } from '~/i18n/locales';
import { getLocaleFromPathname, getPathnameWithoutTrailingSlash } from '~/i18n/route';
import { getUiStrings } from '~/i18n/ui';
import { getSessionSecrets } from '~/utils/session';
import { personSchema, websiteSchema } from '~/utils/meta';
import config from '~/config.json';
import styles from './root.module.css';
// Global stylesheets are linked via the `links` export (?url imports) instead
// of side-effect imports: the Remix Vite plugin can attribute side-effect CSS
// to an arbitrary route chunk, which dropped these globals from every page
// except /contact after the 2.17 upgrade.
import resetStylesHref from './reset.css?url';
import globalStylesHref from './global.css?url';

export const links = () => [
  { rel: 'stylesheet', href: resetStylesHref },
  { rel: 'stylesheet', href: globalStylesHref },
  {
    rel: 'preload',
    href: InterVariable,
    as: 'font',
    type: 'font/woff2',
    crossOrigin: '',
  },
  { rel: 'manifest', href: '/manifest.json' },
  { rel: 'icon', href: '/favicon.ico' },
  { rel: 'icon', href: '/favicon.svg', type: 'image/svg+xml' },
  { rel: 'shortcut_icon', href: '/shortcut.png', type: 'image/png', sizes: '64x64' },
  { rel: 'apple-touch-icon', href: '/icon-256.png', sizes: '256x256' },
  { rel: 'author', href: '/humans.txt', type: 'text/plain' },
];

export const loader = async ({ request, context }) => {
  const { url } = request;
  const { pathname } = new URL(url);
  const locale = getLocaleFromPathname(pathname);
  const pathnameSliced = getPathnameWithoutTrailingSlash(pathname);
  const canonicalUrl = `${config.url}${pathnameSliced}`;
  const alternateLinks = getAlternateLinks(pathnameSliced);

  const { getSession, commitSession } = createCookieSessionStorage({
    cookie: {
      name: '__session',
      httpOnly: true,
      maxAge: 604_800,
      path: '/',
      sameSite: 'lax',
      secrets: getSessionSecrets(request, context.cloudflare.env),
      secure: true,
    },
  });

  const session = await getSession(request.headers.get('Cookie'));
  const theme = session.get('theme') || 'dark';

  return json(
    { canonicalUrl, locale, alternateLinks, theme },
    {
      headers: {
        'Set-Cookie': await commitSession(session),
      },
    }
  );
};

// Initial document navigations may share the router's "default" key.
// Keep a saved position for one case from overriding another case's hash.
function scrollKey({ key, pathname, hash }) {
  return key === 'default' ? pathname + hash : key;
}

export default function App() {
  let { canonicalUrl, locale, alternateLinks, theme } = useLoaderData();
  const fetcher = useFetcher();
  const { state } = useNavigation();
  const htmlLang = localeMeta[locale]?.htmlLang || localeMeta.en.htmlLang;

  if (fetcher.formData?.has('theme')) {
    theme = fetcher.formData.get('theme');
  }

  function toggleTheme(newTheme) {
    fetcher.submit(
      { theme: newTheme ? newTheme : theme === 'dark' ? 'light' : 'dark' },
      { action: '/api/set-theme', method: 'post' }
    );
  }

  useEffect(() => {
    console.info(
      `${config.ascii}\n`,
      `Taking a peek huh? Check out the source code: ${config.repo}\n\n`
    );
  }, []);

  return (
    <html lang={htmlLang}>
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        {/* Theme color doesn't support oklch so I'm hard coding these hexes for now */}
        <meta name="theme-color" content={theme === 'dark' ? '#111' : '#F2F2F2'} />
        <meta
          name="color-scheme"
          content={theme === 'light' ? 'light dark' : 'dark light'}
        />
        <style dangerouslySetInnerHTML={{ __html: themeStyles }} />
        <Meta />
        <Links />
        <link rel="canonical" href={canonicalUrl} />
        {alternateLinks.map(link => (
          <link
            key={link.hrefLang}
            rel={link.rel}
            hrefLang={link.hrefLang}
            href={link.href}
          />
        ))}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema()) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema(locale)) }}
        />
      </head>
      <body data-theme={theme}>
        <ThemeProvider theme={theme} toggleTheme={toggleTheme}>
          <Progress />
          <VisuallyHidden showOnFocus as="a" className={styles.skip} href="#main-content">
            {getUiStrings(locale).skipToMain}
          </VisuallyHidden>
          <Navbar />
          <main
            id="main-content"
            className={styles.container}
            tabIndex={-1}
            data-loading={state === 'loading'}
          >
            <Outlet />
          </main>
        </ThemeProvider>
        <ScrollRestoration getKey={scrollKey} />
        <Scripts />
      </body>
    </html>
  );
}

export function ErrorBoundary() {
  const error = useRouteError();

  return (
    <html lang="en">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="theme-color" content="#111" />
        <meta name="color-scheme" content="dark light" />
        <style dangerouslySetInnerHTML={{ __html: themeStyles }} />
        <Meta />
        <Links />
      </head>
      <body data-theme="dark">
        <Error error={error} />
        <ScrollRestoration getKey={scrollKey} />
        <Scripts />
      </body>
    </html>
  );
}
