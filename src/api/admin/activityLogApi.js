import apiClient from '../apiClient';

export const activityLogApi = {
  list: (params) => apiClient.get('/admin/activity-logs', { params }),
};