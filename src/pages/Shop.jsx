import { useEffect, useState } from 'react';
import { useLang } from '../context/LanguageContext';
import { listProducts, listCategories, listBrands } from '../services/productsService';
import ProductCard from '../components/ProductCard';

export default function Shop() {
  const { lang, t } = useLang();
  const [categories, setCategories] = useState([]);
  const [brands, setBrands] = useState([]);
  const [products, setProducts] = useState([]);
  const [filter, setFilter] = useState('all');
  const [brandFilter, setBrandFilter] = useState('all');
  const [search, setSearch] = useState('');
  const [sort, setSort] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    listCategories().then(setCategories);
    listBrands().then(setBrands);
  }, []);

  useEffect(() => {
    setLoading(true);
    listProducts({ category: filter, brand: brandFilter, search, sort }).then(list => {
      setProducts(list);
      setLoading(false);
    });
  }, [filter, brandFilter, search, sort]);

  return (
    <section>
      <div className="container">
        <div className="page-head">
          <span className="eyebrow">{t('navShop')}</span>
          <h1>{t('selectionTitle')}</h1>
        </div>

        <div className="two-col" style={{ marginBottom: 24 }}>
          <div className="form-row">
            <label>{t('search')}</label>
            <input value={search} onChange={e => setSearch(e.target.value)} placeholder={lang === 'fr' ? 'Rechercher un produit...' : lang === 'ar' ? 'ابحث عن منتج...' : 'Search a product...'} />
          </div>
          <div className="form-row">
            <label>{lang === 'fr' ? 'Trier par prix' : lang === 'ar' ? 'الترتيب حسب السعر' : 'Sort by price'}</label>
            <select value={sort} onChange={e => setSort(e.target.value)}>
              <option value="">{lang === 'fr' ? 'Pertinence' : lang === 'ar' ? 'الأكثر صلة' : 'Relevance'}</option>
              <option value="price_asc">{lang === 'fr' ? 'Prix croissant' : lang === 'ar' ? 'السعر تصاعدي' : 'Price: low to high'}</option>
              <option value="price_desc">{lang === 'fr' ? 'Prix décroissant' : lang === 'ar' ? 'السعر تنازلي' : 'Price: high to low'}</option>
            </select>
          </div>
        </div>

        <div className="filter-row">
          <button className={`chip ${filter === 'all' ? 'active' : ''}`} onClick={() => setFilter('all')}>{t('all')}</button>
          {categories.map(c => (
            <button key={c.id} className={`chip ${filter === c.id ? 'active' : ''}`} onClick={() => setFilter(c.id)}>
              {lang === 'fr' ? c.nameFr : c.nameEn}
            </button>
          ))}
        </div>

        {brands.length > 0 && (
          <div className="filter-row">
            <button className={`chip ${brandFilter === 'all' ? 'active' : ''}`} onClick={() => setBrandFilter('all')}>
              {lang === 'fr' ? 'Toutes les marques' : lang === 'ar' ? 'كل العلامات' : 'All brands'}
            </button>
            {brands.map(b => (
              <button key={b.id} className={`chip ${brandFilter === b.name ? 'active' : ''}`} onClick={() => setBrandFilter(b.name)}>
                {b.name}
              </button>
            ))}
          </div>
        )}

        {loading ? (
          <p style={{ color: 'var(--muted)' }}>{lang === 'fr' ? 'Chargement...' : lang === 'ar' ? 'جارٍ التحميل...' : 'Loading...'}</p>
        ) : products.length === 0 ? (
          <div className="empty-state">{lang === 'fr' ? 'Aucun produit trouvé.' : lang === 'ar' ? 'لم يتم العثور على منتجات.' : 'No products found.'}</div>
        ) : (
          <div className="prod-grid">
            {products.map(p => <ProductCard key={p.id} product={p} />)}
          </div>
        )}
      </div>
    </section>
  );
}
