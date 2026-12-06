import { useProfile } from '../../hooks/useProfile';
import ProfileNav from '../../components/profile/ProfileNav';
import AvatarUploader from '../../components/profile/AvatarUploader';
import ProfileForm from '../../components/profile/ProfileForm';
import Card, { CardHeader } from '../../components/ui/Card';
import { Skeleton } from '../../components/ui/Skeleton';

export default function ProfilePage() {
  const { data: user, isLoading } = useProfile();

  return (
    <div className="max-w-2xl mx-auto px-6 py-10">
      <h1 className="text-xl font-semibold text-ink-900 mb-1">Account settings</h1>
      <p className="text-sm text-ink-600 mb-6">Manage your profile, security, and preferences.</p>

      <ProfileNav />

      {isLoading ? (
        <div className="space-y-4">
          <Skeleton className="h-20 w-full rounded-card" />
          <Skeleton className="h-48 w-full rounded-card" />
        </div>
      ) : (
        <div className="space-y-6">
          <Card>
            <CardHeader title="Profile photo" />
            <AvatarUploader user={user} />
          </Card>

          <Card>
            <CardHeader title="Personal information" />
            <ProfileForm user={user} />
          </Card>
        </div>
      )}
    </div>
  );
}