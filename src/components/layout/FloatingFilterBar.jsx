import { useState } from 'react';
import { Search, X } from 'lucide-react';

export default function FloatingFilterBar({ search, onSearchChange }) {
  return (
    <div style={{
      background: '#fff',
      borderBottom: '1px solid var(--color-hairline)',
      padding: '12px 0',
    }}>
      <div className="container">
        {/* Search only — no filter chips */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <div style={{ position: 'relative', flex: 1, maxWidth: 480 }}>
            <div style={{
              position: 'absolute',
              left: 14,
              top: '50%',
              transform: 'translateY(-50%)',
              color: 'var(--color-warm-grey)',
              display: 'flex',
            }}>
              <Search size={16} />
            </div>
            <input
              id="menu-search"
              type="text"
              placeholder="Cari menu favoritmu..."
              value={search}
              onChange={e => onSearchChange(e.target.value)}
              style={{
                width: '100%',
                padding: '11px 14px 11px 40px',
                borderRadius: 50,
                border: '1.5px solid var(--color-hairline)',
                fontFamily: 'var(--font-body)',
                fontSize: 14,
                color: 'var(--color-charcoal)',
                background: 'var(--color-off-white)',
                outline: 'none',
                transition: 'border-color 0.2s ease',
              }}
              onFocus={e => e.target.style.borderColor = 'var(--color-terracotta)'}
              onBlur={e => e.target.style.borderColor = 'var(--color-hairline)'}
            />
            {search && (
              <button
                onClick={() => onSearchChange('')}
                style={{
                  position: 'absolute',
                  right: 12,
                  top: '50%',
                  transform: 'translateY(-50%)',
                  background: 'none',
                  border: 'none',
                  cursor: 'pointer',
                  color: 'var(--color-warm-grey)',
                  display: 'flex',
                  padding: 2,
                }}
              >
                <X size={16} />
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
