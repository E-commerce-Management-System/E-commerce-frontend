import { useProductList } from '../../hooks/useProducts';
import ProductGrid from '../catalog/ProductGrid';

export default function RelatedProducts({ categoryId, excludeId }) {
  const { data, isLoading } = useProductList({ category_id: categoryId, per_page: 4 });

  const products = data?.data?.filter((p) => p.id !== excludeId);

  if (!isLoading && !products?.length) return null;

  return (
    <section className="border-t border-surface-border pt-10 mt-10">
      <h2 className="text-lg font-semibold text-ink-900 mb-5">You might also like</h2>
      <ProductGrid products={products} isLoading={isLoading} />
    </section>
  );
}