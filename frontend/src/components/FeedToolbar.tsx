import "./FeedToolbar.css";

export type SortMode = "recent" | "popular";

interface FeedToolbarProps {
  query: string;
  onQueryChange: (query: string) => void;
  sortMode: SortMode;
  onSortModeChange: (sortMode: SortMode) => void;
}

export function FeedToolbar({
  query,
  onQueryChange,
  sortMode,
  onSortModeChange,
}: FeedToolbarProps) {
  return (
    <div className="feed-toolbar">
      <label className="sr-only" htmlFor="feed-search">
        Rechercher dans le fil
      </label>
      <input
        className="feed-toolbar__input"
        id="feed-search"
        type="search"
        value={query}
        onChange={(event) => onQueryChange(event.target.value)}
        placeholder="Rechercher dans le fil…"
      />
      <div className="segmented" role="group" aria-label="Trier les posts">
        <button
          className="segmented__btn"
          type="button"
          aria-pressed={sortMode === "recent"}
          onClick={() => onSortModeChange("recent")}
        >
          Récents
        </button>
        <button
          className="segmented__btn"
          type="button"
          aria-pressed={sortMode === "popular"}
          onClick={() => onSortModeChange("popular")}
        >
          Populaires
        </button>
      </div>
    </div>
  );
}
