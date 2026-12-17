import { useState, useRef } from 'react';
import { UtensilsCrossed } from 'lucide-react';
import { useMenus, useSiteSections } from '../hooks/usePublicContent';
import MenuCard from '../components/catalog/MenuCard';
import MenuDetailModal from '../components/catalog/MenuDetailModal';
import StickyCategoryNav from '../components/layout/StickyCategoryNav';
import FloatingFilterBar from '../components/layout/FloatingFilterBar';

export default function CatalogSection() {
  const { items: menuItems, isLoading } = useMenus();
  const { sectionsMap, isSectionVisible } = useSiteSections();
  const [activeCategory, setActiveCategory] = useState('all');
  const [search, setSearch]               = useState('');
  const [selectedItem, setSelectedItem]   = useState(null);
  const sectionRef = useRef(null);

  const section = sectionsMap.catalog;
  const visible = isSectionVisible('catalog') && (isLoading || menuItems.length > 0);
  if (!visible) return null;

  const filtered = menuItems.filter(item => {
    const matchCat    = activeCategory === 'all' || item.category === activeCategory;
    const matchSearch = !search ||
      item.name.toLowerCase().includes(search.toLowerCase()) ||
      (item.description || '').toLowerCase().includes(search.toLowerCase());
    return matchCat && matchSearch;
  });

  return (
    <section id="menu" ref={sectionRef} style={{ paddingBottom: 64 }}>
      {/* Section header */}
      <div className="container" style={{ paddingTop: 64, paddingBottom: 32 }}>
        <div style={{ textAlign: 'center' }}>
          {section?.badge_text && (
            <div style={{
              fontSize: 12, fontWeight: 600, color: 'var(--color-terracotta)',
              textTransform: 'uppercase', letterSpacing: '2px', marginBottom: 6,
              display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6,
            }}>
              <UtensilsCrossed size={13} /> {section.badge_text}
            </div>
          )}
          <h2 className="section-title" style={{ textAlign: 'center' }}>
            {section?.title || 'Menu Kami'}
          </h2>
          {section?.subtitle && (
            <p className="section-subtitle" style={{ textAlign: 'center', maxWidth: 400, margin: '8px auto 0' }}>
              {section.subtitle}
            </p>
          )}
        </div>
      </div>

      {/* Category nav */}
      <StickyCategoryNav
        activeCategory={activeCategory}
        onCategoryChange={setActiveCategory}
        catalogRef={sectionRef}
      />

      {/* Search bar */}
      <FloatingFilterBar
        search={search}
        onSearchChange={setSearch}
      />

      {/* Results */}
      <div className="container" style={{ paddingTop: 32 }}>
        <div style={{ marginBottom: 20, fontSize: 14, color: 'var(--color-warm-grey)' }}>
          {isLoading
            ? 'Memuat daftar menu...'
            : filtered.length > 0
              ? `Menampilkan ${filtered.length} dari ${menuItems.length} menu`
              : ''}
        </div>

        {isLoading ? (
          <div className="menu-cards-grid">
            {Array.from({ length: 8 }).map((_, i) => (
              <div key={i} className="card" style={{ overflow: 'hidden' }}>
                <div className="skeleton" style={{ paddingBottom: '75%', borderRadius: 0 }} />
                <div style={{ padding: '12px', display: 'flex', flexDirection: 'column', gap: 8 }}>
                  <div className="skeleton" style={{ height: 10, width: 64 }} />
                  <div className="skeleton" style={{ height: 16, width: '80%' }} />
                  <div className="skeleton" style={{ height: 14, width: 72 }} />
                </div>
              </div>
            ))}
          </div>
        ) : filtered.length > 0 ? (
          <div className="menu-cards-grid">
            {filtered.map((item, i) => (
              <div key={item.id} style={{ animation: `fadeInUp 0.4s ${Math.min(i * 0.05, 0.4)}s ease both` }}>
                <MenuCard item={item} onClick={() => setSelectedItem(item)} />
              </div>
            ))}
          </div>
        ) : (
          <EmptyState onReset={() => { setSearch(''); setActiveCategory('all'); }} />
        )}
      </div>

      {selectedItem && (
        <MenuDetailModal item={selectedItem} onClose={() => setSelectedItem(null)} />
      )}

      {/* Style CSS-in-JS khusus untuk Responsif 2 Kolom di Mobile */}
      <style>{`
        .menu-cards-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));
          gap: 20px;
        }

        /* Khusus layar HP/Mobile (640px ke bawah): paksa 2 kolom sejajar & rapatkan gap */
        @media (max-width: 640px) {
          .menu-cards-grid {
            grid-template-columns: repeat(2, 1fr) !important;
            gap: 10px !important;
          }
        }
      `}</style>
    </section>
  );
}

function EmptyState({ onReset }) {
  return (
    <div style={{ textAlign: 'center', padding: '60px 20px', animation: 'fadeIn 0.3s ease' }}>
      <div style={{ marginBottom: 16, color: 'var(--color-hairline)' }}>
        <UtensilsCrossed size={48} />
      </div>
      <h3 style={{ fontWeight: 700, color: 'var(--color-charcoal)', marginBottom: 8 }}>Menu tidak ditemukan</h3>
      <p style={{ color: 'var(--color-warm-grey)', marginBottom: 24 }}>Coba kata kunci yang berbeda.</p>
      <button className="btn btn-outline" onClick={onReset}>Reset Pencarian</button>
    </div>
  );
}
