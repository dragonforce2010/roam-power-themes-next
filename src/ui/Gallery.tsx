import { Button, Classes, Dialog, InputGroup, NonIdealState, Tag } from "@blueprintjs/core";
import React, { useEffect, useState } from "react";
import { selectTheme, toggleFavorite } from "../actions";
import { THEMES } from "../themes/registry";
import { CATEGORIES, type Category, type Theme } from "../themes/tokens";
import { AppearancePicker } from "./AppearancePicker";
import { CoexistenceBanner } from "./CoexistenceBanner";
import { useLive, useStrings } from "./context";
import { ThemePreview } from "./ThemePreview";

type Filter = "all" | "favorites" | Category;

export function matchesQuery(theme: Theme, query: string): boolean {
  const q = query.trim().toLowerCase();
  if (!q) return true;
  return [theme.id, theme.name, theme.nameZh, theme.description, theme.descriptionZh].some((field) => field.toLowerCase().includes(q));
}

export const ThemeCard = ({ theme }: { theme: Theme }) => {
  const { store, engine, coexistence } = useLive();
  const { t, zh } = useStrings();
  const current = store.get("theme") === theme.id || (!THEMES.some((x) => x.id === store.get("theme")) && engine.currentTheme.id === theme.id);
  const favorite = store.get("favorites").includes(theme.id);
  const paused = coexistence?.yielded() ?? false;
  return (
    <div
      className={`rpt-card${current ? " rpt-card--current" : ""}`}
      role="button"
      tabIndex={0}
      data-theme-id={theme.id}
      aria-label={theme.name}
      onMouseEnter={() => !paused && engine.preview(theme.id)}
      onMouseLeave={() => engine.preview(null)}
      onFocus={() => !paused && engine.preview(theme.id)}
      onBlur={() => engine.preview(null)}
      onClick={() => selectTheme(store, theme.id)}
      onKeyDown={(event) => {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          selectTheme(store, theme.id);
        }
      }}
    >
      <ThemePreview theme={theme} />
      <div className="rpt-card-body">
        <div className="rpt-card-title">
          <span>{zh ? theme.nameZh : theme.name}</span>
          {current && <Tag minimal round intent="primary">{t.current}</Tag>}
          <Button
            minimal
            small
            className="rpt-star"
            icon={favorite ? "star" : "star-empty"}
            aria-label={favorite ? t.unfavorite : t.favorite}
            title={favorite ? t.unfavorite : t.favorite}
            onClick={(event) => {
              event.stopPropagation();
              toggleFavorite(store, theme.id);
            }}
          />
        </div>
        <div className="rpt-card-desc">{zh ? theme.descriptionZh : theme.description}</div>
      </div>
    </div>
  );
};

export const GalleryBody = () => {
  const { store } = useLive();
  const { t } = useStrings();
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState<Filter>("all");
  const favorites = store.get("favorites");
  const visible = THEMES.filter(
    (theme) => (filter === "all" || (filter === "favorites" ? favorites.includes(theme.id) : theme.category === filter)) && matchesQuery(theme, query),
  );
  const filters: Filter[] = ["all", "favorites", ...CATEGORIES];
  return (
    <div className="rpt-gallery">
      <CoexistenceBanner />
      <div className="rpt-gallery-toolbar">
        <InputGroup leftIcon="search" round placeholder={t.searchThemes} value={query} autoFocus onChange={(event) => setQuery(event.target.value)} />
        <AppearancePicker />
      </div>
      <div className="rpt-filters" role="tablist">
        {filters.map((name) => (
          <Button key={name} small minimal={filter !== name} active={filter === name} intent={filter === name ? "primary" : "none"} text={t[name]} onClick={() => setFilter(name)} />
        ))}
      </div>
      {visible.length ? (
        <div className="rpt-grid">
          {visible.map((theme) => (
            <ThemeCard key={theme.id} theme={theme} />
          ))}
        </div>
      ) : (
        <NonIdealState icon={filter === "favorites" ? "star-empty" : "search"} title={filter === "favorites" ? t.noFavorites : t.noThemes} />
      )}
    </div>
  );
};

export const GalleryDialog = () => {
  const { ui, engine } = useLive();
  const { t } = useStrings();
  const isOpen = ui.open === "gallery";
  useEffect(() => {
    if (!isOpen) engine.preview(null);
  }, [isOpen, engine]);
  return (
    <Dialog isOpen={isOpen} onClose={() => ui.hide()} title={t.gallery} icon="tint" className="rpt-ui rpt-dialog rpt-dialog--gallery" backdropClassName="rpt-backdrop">
      <div className={Classes.DIALOG_BODY}>{isOpen && <GalleryBody />}</div>
    </Dialog>
  );
};
