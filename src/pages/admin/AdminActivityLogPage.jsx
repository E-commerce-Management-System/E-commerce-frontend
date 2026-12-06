import { useState } from 'react';
import { useAdminActivityLog } from '../../hooks/admin/useAdminActivityLog';
import AdminPageHeader from '../../components/admin/AdminPageHeader';
import ActivityLogFilterBar from '../../components/admin/activity/ActivityLogFilterBar';
import ActivityLogTimeline from '../../components/admin/activity/ActivityLogTimeline';
import Pagination from '../../components/ui/Pagination';
import EmptyState from '../../components/ui/EmptyState';
import { Skeleton } from '../../components/ui/Skeleton';

export default function AdminActivityLogPage() {
  const [page, setPage] = useState(1);
  const [filters, setFilters] = useState({});

  const { data, isLoading } = useAdminActivityLog({ ...filters, page, per_page: 20 });
  const logs = data?.data ?? [];
  const meta = data?.meta ?? data;

  return (
    <div>
      <AdminPageHeader title="Activity Log" description={`${meta?.total ?? logs.length} recorded actions`} />

      <ActivityLogFilterBar filters={filters} onChange={(f) => { setFilters(f); setPage(1); }} />

      <div className="bg-surface border border-surface-border rounded-card overflow-hidden">
        {isLoading ? (
          <div className="p-5 space-y-4">
            {Array.from({ length: 6 }).map((_, i) => <Skeleton key={i} className="h-10 w-full" />)}
          </div>
        ) : !logs.length ? (
          <div className="py-12">
            <EmptyState title="No activity recorded" description="Try adjusting your filters." />
          </div>
        ) : (
          <ActivityLogTimeline logs={logs} />
        )}
      </div>

      {meta?.last_page > 1 && (
        <Pagination currentPage={meta.current_page ?? page} lastPage={meta.last_page} onChange={setPage} />
      )}
    </div>
  );
}