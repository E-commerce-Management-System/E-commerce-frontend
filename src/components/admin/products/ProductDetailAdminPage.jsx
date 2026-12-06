import { useParams, Link, Navigate } from 'react-router-dom';
import { useAdminProduct } from '../../hooks/admin/useAdminProducts';
import ProductGalleryManager from '../../components/admin/products/ProductGalleryManager';
import Card, { CardHeader } from '../../components/ui/Card';
import Badge from '../../components/ui/Badge';
import { Skeleton } from '../../components/ui/Skeleton';
import { formatCurrency } from '../../utils/formatCurrency';

export default function ProductDetailAdminPage() {
  const { id } = useParams();
  const { data: product, isLoading } = useAdminProduct(id);

  if (isLoading) {
    return (
      <div className="space-y-4">
        <Skeleton className="h-6 w-48" />
        <Skeleton className="h-40 w-full rounded-card" />
      </div>
    );
  }

  if (!product) return <Navigate to="/admin/products" replace />;

  return (
    <div className="max-w-4xl">
      <Link to="/admin/products" className="text-sm text-ink-600 hover:text-ink-900 flex items-center gap-1 mb-6">
        <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M15 18l-6-6 6-6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
        Back to products
      </Link>

      <div className="flex items-center gap-3 mb-6">
        <h1 className="text-xl font-semibold text-ink-900">{product.name}</h1>
        <Badge variant={product.status ? 'success' : 'default'}>{product.status ? 'Active' : 'Inactive'}</Badge>
        {product.featured && <Badge variant="brand">Featured</Badge>}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="md:col-span-2">
          <CardHeader title="Gallery" description="First image uploaded becomes primary automatically." />
          <ProductGalleryManager productId={product.id} />
        </Card>

        <Card>
          <CardHeader title="Details" />
          <dl className="space-y-3 text-sm">
            <div className="flex justify-between">
              <dt className="text-ink-600">SKU</dt>
              <dd className="font-mono text-ink-900">{product.sku}</dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-ink-600">Price</dt>
              <dd className="text-ink-900 font-medium">{formatCurrency(product.price)}</dd>
            </div>
            {product.sale_price && (
              <div className="flex justify-between">
                <dt className="text-ink-600">Sale price</dt>
                <dd className="text-ink-900 font-medium">{formatCurrency(product.sale_price)}</dd>
              </div>
            )}
            <div className="flex justify-between">
              <dt className="text-ink-600">Stock</dt>
              <dd className={product.stock <= 5 ? 'text-danger-600 font-semibold' : 'text-ink-900 font-medium'}>
                {product.stock}
              </dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-ink-600">Category</dt>
              <dd className="text-ink-900">{product.category?.name ?? '—'}</dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-ink-600">Brand</dt>
              <dd className="text-ink-900">{product.brand?.name ?? '—'}</dd>
            </div>
          </dl>
        </Card>
      </div>
    </div>
  );
}