import { TYPE_CONFIG, getAncestors, SH_TREE } from "../data/shCodes";

export default function CodeDetail({ node, onNavigate }) {
  if (!node) {
    return (
      <div className="detail-panel detail-panel--empty">
        <div className="detail-empty">
          <div className="detail-empty__icon">🌳</div>
          <h3>Explorez l'arbre des codes SH</h3>
          <p>Cliquez sur un nœud dans l'arbre pour afficher les détails du code SH et les informations tarifaires associées.</p>
          <div className="detail-empty__tips">
            <div className="tip">
              <span className="tip__icon">▶</span>
              <span>Cliquez sur une section pour la déplier</span>
            </div>
            <div className="tip">
              <span className="tip__icon">🔍</span>
              <span>Utilisez la recherche pour trouver un code</span>
            </div>
            <div className="tip">
              <span className="tip__icon">💶</span>
              <span>Les feuilles affichent le droit tarifaire</span>
            </div>
          </div>
        </div>
      </div>
    );
  }

  const config = TYPE_CONFIG[node.type] || TYPE_CONFIG["subdivision"];
  const ancestors = getAncestors(SH_TREE, node.id);
  const isLeaf = !node.children || node.children.length === 0;

  return (
    <div className="detail-panel">
      {/* Fil d'Ariane */}
      <nav className="breadcrumb" aria-label="Chemin de navigation">
        {ancestors.map((ancestor, i) => (
          <span key={ancestor.id} className="breadcrumb__item">
            {i > 0 && <span className="breadcrumb__sep">›</span>}
            <button
              className={`breadcrumb__link ${ancestor.id === node.id ? "breadcrumb__link--active" : ""}`}
              onClick={() => onNavigate && onNavigate(ancestor)}
            >
              {ancestor.code}
            </button>
          </span>
        ))}
      </nav>

      {/* En-tête */}
      <div className="detail-header" style={{ "--node-border": config.borderColor, "--node-bg": config.bgColor }}>
        <div className="detail-header__meta">
          <span className="detail-header__type" style={{ "--node-color": config.color, "--node-border": config.borderColor }}>
            {config.icon} {config.label}
          </span>
          <span className="detail-header__code">{node.code}</span>
        </div>
        <h2 className="detail-header__title">{node.libelle}</h2>
      </div>

      {/* Informations tarifaires */}
      {isLeaf && (
        <div className="detail-tarif">
          <h3 className="detail-section__title">Données tarifaires</h3>
          <div className="tarif-grid">
            <div className="tarif-card tarif-card--main">
              <div className="tarif-card__label">Droit de douane</div>
              <div className="tarif-card__value">
                {node.droitTarif || "—"}
              </div>
            </div>
            {node.uniteStat && (
              <div className="tarif-card">
                <div className="tarif-card__label">Unité statistique</div>
                <div className="tarif-card__value tarif-card__value--small">
                  {node.uniteStat}
                </div>
              </div>
            )}
            <div className="tarif-card">
              <div className="tarif-card__label">Code NC à 8 chiffres</div>
              <div className="tarif-card__value tarif-card__value--mono">
                {node.code.replace(/\s/g, "")}
              </div>
            </div>
            <div className="tarif-card">
              <div className="tarif-card__label">Régime général</div>
              <div className="tarif-card__value tarif-card__value--small">
                Tiers (MFN)
              </div>
            </div>
          </div>

          {node.notes && (
            <div className="tarif-notes">
              <span className="tarif-notes__icon">ℹ</span>
              <p>{node.notes}</p>
            </div>
          )}

          <div className="tarif-regimes">
            <h4>Régimes tarifaires préférentiels</h4>
            <table className="regimes-table">
              <thead>
                <tr>
                  <th>Régime / Accord</th>
                  <th>Taux</th>
                  <th>Conditions</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>SPG (Pays en développement)</td>
                  <td className="regime__rate">
                    {node.droitTarif === "0%" ? "0%" : node.droitTarif ? `↓ ${node.droitTarif}` : "Var."}
                  </td>
                  <td>Formulaire A / REX</td>
                </tr>
                <tr>
                  <td>CETA (Canada)</td>
                  <td className="regime__rate">0%</td>
                  <td>Règles d'origine CETA</td>
                </tr>
                <tr>
                  <td>JEFTA (Japon)</td>
                  <td className="regime__rate">0%</td>
                  <td>Certif. d'origine EUR.1</td>
                </tr>
                <tr>
                  <td>Accord UE-UK</td>
                  <td className="regime__rate">0%</td>
                  <td>TCA post-Brexit</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Enfants */}
      {!isLeaf && (
        <div className="detail-children">
          <h3 className="detail-section__title">
            Subdivisions ({node.children.length})
          </h3>
          <div className="children-list">
            {node.children.map((child) => {
              const childConfig = TYPE_CONFIG[child.type] || TYPE_CONFIG["subdivision"];
              return (
                <button
                  key={child.id}
                  className="child-item"
                  onClick={() => onNavigate && onNavigate(child)}
                  style={{ "--node-border": childConfig.borderColor }}
                >
                  <span className="child-item__icon">{childConfig.icon}</span>
                  <span className="child-item__code">{child.code}</span>
                  <span className="child-item__label">{child.libelle}</span>
                  <span className="child-item__arrow">→</span>
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* Pied de page */}
      <div className="detail-footer">
        <p>Source : Nomenclature Combinée (NC) — Règlement UE 2023/2364</p>
        <p>Mis à jour au 1er janvier 2024</p>
      </div>
    </div>
  );
}
