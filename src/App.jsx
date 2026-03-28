import { useState, useCallback } from "react";
import TreeNode from "./components/TreeNode";
import CodeDetail from "./components/CodeDetail";
import { SH_TREE, searchCodes, getAncestors } from "./data/shCodes";

export default function App() {
  const [selectedNode, setSelectedNode] = useState(null);
  const [expandedIds, setExpandedIds] = useState(new Set());
  const [searchQuery, setSearchQuery] = useState("");
  const [searchResults, setSearchResults] = useState([]);
  const [isSearching, setIsSearching] = useState(false);

  const handleToggle = useCallback((id) => {
    setExpandedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }
      return next;
    });
  }, []);

  const handleSelect = useCallback((node) => {
    setSelectedNode(node);
  }, []);

  const handleNavigate = useCallback(
    (node) => {
      setSelectedNode(node);
      // Expand ancestors to make the node visible
      const ancestors = getAncestors(SH_TREE, node.id);
      setExpandedIds((prev) => {
        const next = new Set(prev);
        ancestors.forEach((a) => next.add(a.id));
        return next;
      });
    },
    []
  );

  const handleSearch = useCallback((e) => {
    const q = e.target.value;
    setSearchQuery(q);
    if (q.trim().length >= 2) {
      setIsSearching(true);
      setSearchResults(searchCodes(SH_TREE, q.trim()));
    } else {
      setIsSearching(false);
      setSearchResults([]);
    }
  }, []);

  const handleSearchSelect = useCallback(
    (node) => {
      setSearchQuery("");
      setIsSearching(false);
      setSearchResults([]);
      handleNavigate(node);
    },
    [handleNavigate]
  );

  const handleExpandAll = useCallback(() => {
    const allIds = new Set();
    function collect(node) {
      if (node.children && node.children.length > 0) {
        allIds.add(node.id);
        node.children.forEach(collect);
      }
    }
    SH_TREE.forEach(collect);
    setExpandedIds(allIds);
  }, []);

  const handleCollapseAll = useCallback(() => {
    setExpandedIds(new Set());
  }, []);

  return (
    <div className="app">
      {/* Barre de navigation */}
      <header className="app-header">
        <div className="app-header__brand">
          <span className="app-header__logo">⭐</span>
          <div className="app-header__titles">
            <h1 className="app-header__title">L'Étoile</h1>
            <span className="app-header__subtitle">Explorateur de codes SH</span>
          </div>
        </div>

        <div className="app-header__search-wrapper">
          <div className="search-box">
            <span className="search-box__icon">🔍</span>
            <input
              type="text"
              className="search-box__input"
              placeholder="Rechercher un code ou une désignation…"
              value={searchQuery}
              onChange={handleSearch}
              aria-label="Rechercher un code SH"
            />
            {searchQuery && (
              <button
                className="search-box__clear"
                onClick={() => { setSearchQuery(""); setIsSearching(false); setSearchResults([]); }}
                aria-label="Effacer la recherche"
              >
                ✕
              </button>
            )}
          </div>

          {isSearching && (
            <div className="search-results" role="listbox">
              {searchResults.length === 0 ? (
                <div className="search-results__empty">Aucun résultat pour « {searchQuery} »</div>
              ) : (
                searchResults.slice(0, 12).map((node) => (
                  <button
                    key={node.id}
                    className="search-result-item"
                    onClick={() => handleSearchSelect(node)}
                    role="option"
                  >
                    <span className="search-result-item__code">{node.code}</span>
                    <span className="search-result-item__label">{node.libelle}</span>
                    <span className="search-result-item__type">{node.type}</span>
                  </button>
                ))
              )}
              {searchResults.length > 12 && (
                <div className="search-results__more">
                  + {searchResults.length - 12} autres résultats — affinez votre recherche
                </div>
              )}
            </div>
          )}
        </div>

        <div className="app-header__actions">
          <span className="app-header__counter">
            {SH_TREE.reduce((acc, s) => acc + (s.children?.length || 0), 0)} chapitres
          </span>
        </div>
      </header>

      {/* Corps principal */}
      <main className="app-body">
        {/* Panneau arbre */}
        <aside className="tree-panel">
          <div className="tree-panel__toolbar">
            <span className="tree-panel__toolbar-title">Nomenclature SH</span>
            <div className="tree-panel__toolbar-actions">
              <button className="toolbar-btn" onClick={handleExpandAll} title="Tout déplier">
                ⊞ Tout
              </button>
              <button className="toolbar-btn" onClick={handleCollapseAll} title="Tout replier">
                ⊟ Replier
              </button>
            </div>
          </div>

          <div className="tree-panel__content">
            {SH_TREE.map((root) => (
              <TreeNode
                key={root.id}
                node={root}
                depth={0}
                onSelect={handleSelect}
                selectedId={selectedNode?.id}
                expandedIds={expandedIds}
                onToggle={handleToggle}
              />
            ))}
          </div>

          <div className="tree-panel__legend">
            <div className="legend-item legend-item--section">Section</div>
            <div className="legend-item legend-item--chapitre">Chapitre</div>
            <div className="legend-item legend-item--position">Position</div>
            <div className="legend-item legend-item--sous-position">S.-position</div>
            <div className="legend-item legend-item--subdivision">Subdivision</div>
          </div>
        </aside>

        {/* Panneau de détail */}
        <section className="detail-wrapper">
          <CodeDetail
            node={selectedNode}
            onNavigate={handleNavigate}
          />
        </section>
      </main>

      <footer className="app-footer">
        <span>Explorateur codes SH — L'Étoile Logistique</span>
        <span>Nomenclature Combinée UE · Règlement (UE) 2023/2364</span>
      </footer>
    </div>
  );
}
