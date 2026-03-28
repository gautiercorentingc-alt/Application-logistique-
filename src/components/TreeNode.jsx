import { useState, useEffect } from "react";
import { TYPE_CONFIG } from "../data/shCodes";

export default function TreeNode({ node, depth = 0, onSelect, selectedId, expandedIds, onToggle }) {
  const hasChildren = node.children && node.children.length > 0;
  const isExpanded = expandedIds.has(node.id);
  const isSelected = selectedId === node.id;
  const config = TYPE_CONFIG[node.type] || TYPE_CONFIG["subdivision"];

  const handleClick = (e) => {
    e.stopPropagation();
    onSelect(node);
    if (hasChildren) {
      onToggle(node.id);
    }
  };

  return (
    <div className="tree-node-wrapper" style={{ "--depth": depth }}>
      <div
        className={`tree-node ${isSelected ? "tree-node--selected" : ""} tree-node--${node.type}`}
        onClick={handleClick}
        style={{
          "--node-color": config.color,
          "--node-bg": config.bgColor,
          "--node-border": config.borderColor,
          paddingLeft: `${depth * 20 + 12}px`,
        }}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => e.key === "Enter" && handleClick(e)}
        aria-expanded={hasChildren ? isExpanded : undefined}
      >
        <span className="tree-node__toggle">
          {hasChildren ? (
            <span className={`tree-node__chevron ${isExpanded ? "tree-node__chevron--open" : ""}`}>
              ▶
            </span>
          ) : (
            <span className="tree-node__dot">·</span>
          )}
        </span>

        <span className="tree-node__icon">{config.icon}</span>

        <span className="tree-node__code">{node.code}</span>

        <span className="tree-node__label">{node.libelle}</span>

        <span className="tree-node__badge">{config.label}</span>

        {node.droitTarif && (
          <span className="tree-node__tarif">{node.droitTarif}</span>
        )}
      </div>

      {hasChildren && isExpanded && (
        <div className="tree-node__children">
          <div
            className="tree-node__connector"
            style={{ left: `${depth * 20 + 20}px` }}
          />
          {node.children.map((child) => (
            <TreeNode
              key={child.id}
              node={child}
              depth={depth + 1}
              onSelect={onSelect}
              selectedId={selectedId}
              expandedIds={expandedIds}
              onToggle={onToggle}
            />
          ))}
        </div>
      )}
    </div>
  );
}
