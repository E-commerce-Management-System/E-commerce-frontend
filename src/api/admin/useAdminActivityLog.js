import { useQuery } from '@tanstack/react-query';
import { activityLogApi } from '../../api/admin/activityLogApi';

export function useAdminActivityLog(params = {}) {
  return useQuery({
    queryKey: ['admin', 'activity-logs', params],
    queryFn: () => activityLogApi.list(params).then((r) => r.data.data),
  });
}