import { Redirect, Route, Switch, useRoute } from "wouter";
import { AppProvider, useApp } from "@/lib/store";
import { CATEGORIES } from "@/lib/data";
import { categorySlug, cn } from "@/lib/utils";
import { PreviewBar } from "@/components/PreviewBar";
import { Shell } from "@/components/Shell";
import { Dashboard } from "@/pages/Dashboard";
import { CategoriesPage, CollectionsPage, Library } from "@/pages/Library";
import { Auth } from "@/pages/Auth";

export function App() {
  return (
    <AppProvider>
      <div className="min-h-[100dvh]">
        <PreviewBar />
        <PreviewFrame />
      </div>
    </AppProvider>
  );
}

function PreviewFrame() {
  const { preview } = useApp();
  const framed = preview.active && preview.device === "mobile";

  return (
    <div
      className={cn(
        "mx-auto",
        framed
          ? "my-4 min-h-[80dvh] w-[420px] max-w-[calc(100vw-1rem)] overflow-hidden rounded-[36px] border-[6px] border-[var(--line)] bg-[var(--bg)] shadow-[0_30px_80px_-24px_rgba(0,0,0,0.5)]"
          : "w-full",
      )}
    >
      <Switch>
        <Route path="/">
          <Redirect to="/app" />
        </Route>
        <Route path="/login">
          <Auth mode="login" />
        </Route>
        <Route path="/signup">
          <Auth mode="signup" />
        </Route>
        <Route path="/app">
          <Dashboard />
        </Route>
        <Route path="/app/library">
          <Library scope={{ kind: "all" }} />
        </Route>
        <Route path="/app/favorites">
          <Library scope={{ kind: "favorites" }} />
        </Route>
        <Route path="/app/collections">
          <CollectionsPage />
        </Route>
        <Route path="/app/collections/:id">
          <CollectionRoute />
        </Route>
        <Route path="/app/categories">
          <CategoriesPage />
        </Route>
        <Route path="/app/categories/:slug">
          <CategoryRoute />
        </Route>
        <Route>
          <NotFound />
        </Route>
      </Switch>
    </div>
  );
}

function CollectionRoute() {
  const [, params] = useRoute("/app/collections/:id");
  return <Library scope={{ kind: "collection", id: params?.id ?? "" }} />;
}

function CategoryRoute() {
  const [, params] = useRoute("/app/categories/:slug");
  const slug = params?.slug ?? "";
  const name = CATEGORIES.find((category) => categorySlug(category) === slug) ?? "Website";
  return <Library scope={{ kind: "category", name }} />;
}

function NotFound() {
  return (
    <Shell>
      <div className="panel mx-auto mt-10 max-w-md p-8 text-center">
        <p className="eyebrow">404</p>
        <h1 className="display mt-2 text-3xl">This page left the nest.</h1>
        <p className="mt-2 text-sm text-[var(--muted)]">The link you followed does not point anywhere here.</p>
        <a href="/app" className="btn btn-primary mt-5">
          Back to overview
        </a>
      </div>
    </Shell>
  );
}
