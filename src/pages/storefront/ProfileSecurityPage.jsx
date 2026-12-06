import ProfileNav from '../../components/profile/ProfileNav';
import ChangePasswordForm from '../../components/profile/ChangePasswordForm';
import Card, { CardHeader } from '../../components/ui/Card';

export default function ProfileSecurityPage() {
  return (
    <div className="max-w-2xl mx-auto px-6 py-10">
      <h1 className="text-xl font-semibold text-ink-900 mb-1">Account settings</h1>
      <p className="text-sm text-ink-600 mb-6">Manage your profile, security, and preferences.</p>

      <ProfileNav />

      <Card>
        <CardHeader
          title="Change password"
          description="You'll stay signed in on this device; other sessions will be signed out."
        />
        <ChangePasswordForm />
      </Card>
    </div>
  );
}