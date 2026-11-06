import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  HeadContent,
  Scripts,
} from "@tanstack/react-router";
import { useEffect, type ReactNode } from "react";

import appCss from "../styles.css?url";
import { reportHiggsfieldError } from "../lib/higgsfield-error-reporting";
import appMetaJson from "../app-meta.json";

declare const __HF_DESIGN_INSPECTOR__: boolean;

const DEFAULT_TITLE = "AETHER · Spatial Vocabulary & Visual Recall";
const DEFAULT_DESCRIPTION =
  "Interaktiver 3D-Anatomie-Trainer mit Röntgen-Fresnel-Shader, 90°-Zweitperspektive und Leitner-Abruf auf Basis von BodyParts3D 4.0.";

type AppMeta = {
  og_title?: string | null;
  og_description?: string | null;
  og_image_url?: string | null;
  favicon_url?: string | null;
  og_video_url?: string | null;
  marketplace_cover_url?: string | null;
};

const appMeta = appMetaJson as AppMeta;

const APP_HOST_ZONES = ["higgsfield.app", "higgsfield-dev.app"];

function toOwnAssetUrl(value: string | null | undefined): string | null {
  if (!value) return null;
  if (value.startsWith("/")) return value;
  try {
    const u = new URL(value);
    const isAppHost = APP_HOST_ZONES.some(
      (zone) => u.hostname === zone || u.hostname.endsWith(`.${zone}`),
    );
    if (isAppHost) return u.pathname + u.search;
    return value;
  } catch {
    return value;
  }
}

function buildHead(meta: AppMeta) {
  const title = meta.og_title || DEFAULT_TITLE;
  const description = meta.og_description || DEFAULT_DESCRIPTION;
  const ogImage = toOwnAssetUrl(meta.og_image_url);
  const favicon = toOwnAssetUrl(meta.favicon_url);
  const ogVideo = toOwnAssetUrl(meta.og_video_url);

  return {
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title },
      { name: "description", content: description },
      { name: "theme-color", content: ["#", "070a0f"].join("") },
      {
        httpEquiv: "Content-Security-Policy",
        content:
          "default-src 'self' https: data: blob:; media-src 'self' https: data: blob:; img-src 'self' https: data: blob:; connect-src 'self' https: blob:; script-src 'self' 'unsafe-inline' 'unsafe-eval' https:; style-src 'self' 'unsafe-inline' https:;",
      },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      {
        name: "twitter:card",
        content: ogImage ? "summary_large_image" : "summary",
      },
      ...(ogImage
        ? [
            { property: "og:image", content: ogImage },
            { name: "twitter:image", content: ogImage },
          ]
        : []),
      ...(ogVideo ? [{ property: "og:video", content: ogVideo }] : []),
    ],
    links: [
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      {
        rel: "preconnect",
        href: "https://fonts.gstatic.com",
        crossOrigin: "anonymous" as const,
      },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@400;500;600&family=Outfit:wght@400;500;600;700&display=swap",
      },
      { rel: "stylesheet", href: appCss },
      ...(favicon
        ? [
            { rel: "icon", href: favicon },
            { rel: "apple-touch-icon", href: favicon },
          ]
        : []),
    ],
  };
}

function NotFoundComponent() {
  return (
    <div className="aether-page-shell flex min-h-dvh items-center justify-center px-4">
      <div className="aether-modal-card mx-auto max-w-md rounded-2xl p-8 text-center">
        <p className="font-mono text-xs uppercase tracking-widest aether-text-muted">
          STATUS 404
        </p>
        <h1 className="mt-2 text-2xl font-semibold aether-text-ink">
          Ansicht nicht gefunden
        </h1>
        <p className="mt-2 text-sm aether-text-muted">
          Die angeforderte anatomische Ansicht existiert unter dieser Adresse
          nicht.
        </p>
        <Link
          to="/"
          className="aether-nav-launch-cta mt-5 inline-flex px-4 py-2 rounded-lg text-xs font-mono uppercase tracking-widest"
        >
          ZURÜCK ZUM TRAINER
        </Link>
      </div>
    </div>
  );
}

function ErrorComponent({
  error,
  reset,
}: {
  error: Error;
  reset: () => void;
}) {
  console.error(error);
  const router = useRouter();
  useEffect(() => {
    reportHiggsfieldError(error, {
      boundary: "tanstack_root_error_component",
    });
  }, [error]);

  return (
    <div className="aether-page-shell flex min-h-dvh items-center justify-center px-4">
      <div className="aether-modal-card max-w-md rounded-2xl p-8 text-center">
        <h1 className="text-xl font-semibold aether-text-ink">
          Ansicht konnte nicht geladen werden
        </h1>
        <p className="mt-2 text-sm aether-text-muted">
          Bitte aktualisiere die Seite oder kehre zur Hauptansicht zurück.
        </p>
        <div className="mt-5 flex flex-wrap justify-center gap-3">
          <button
            type="button"
            onClick={() => {
              router.invalidate();
              reset();
            }}
            className="aether-nav-launch-cta px-4 py-2 rounded-lg text-xs font-mono uppercase tracking-widest"
          >
            ERNEUT VERSUCHEN
          </button>
          <a
            href="/"
            className="aether-secondary-action px-4 py-2 rounded-lg text-xs font-mono uppercase tracking-widest"
          >
            STARTSEITE
          </a>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()(
  {
    head: () => buildHead(appMeta),
    shellComponent: RootShell,
    component: RootComponent,
    notFoundComponent: NotFoundComponent,
    errorComponent: ErrorComponent,
  },
);

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="de" data-theme="default-dark" style={{ colorScheme: "dark" }}>
      <head>
        <HeadContent />
      </head>
      <body className="aether-body">
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();

  useEffect(() => {
    if (!__HF_DESIGN_INSPECTOR__) {
      return;
    }

    void import("../module/design-inspector/runtime")
      .then(({ installHiggsfieldDesignInspector }) => {
        installHiggsfieldDesignInspector();
      })
      .catch((error) => {
        reportHiggsfieldError(
          error instanceof Error
            ? error
            : new Error("Failed to load design inspector"),
          {
            boundary: "higgsfield_design_inspector_import",
          },
        );
      });
  }, []);

  return (
    <QueryClientProvider client={queryClient}>
      <Outlet />
    </QueryClientProvider>
  );
}
