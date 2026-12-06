import { useState, useEffect } from 'react';
import Input from '../ui/Input';
import Button from '../ui/Button';
import { useUpdateProfile } from '../../hooks/useProfile';

export default function ProfileForm({ user }) {
  const [form, setForm] = useState({ name: '', email: '' });
  const updateProfile = useUpdateProfile();

  useEffect(() => {
    if (user) setForm({ name: user.name ?? '', email: user.email ?? '' });
  }, [user]);

  const errors = updateProfile.error?.response?.data?.errors ?? {};

  const handleSubmit = (e) => {
    e.preventDefault();
    updateProfile.mutate(form);
  };

  return (
    <form onSubmit={handleSubmit}>
      <Input
        label="Full name"
        value={form.name}
        onChange={(e) => setForm({ ...form, name: e.target.value })}
        error={errors.name?.[0]}
        required
      />
      <Input
        label="Email"
        type="email"
        value={form.email}
        onChange={(e) => setForm({ ...form, email: e.target.value })}
        error={errors.email?.[0]}
        required
      />

      <Button type="submit" loading={updateProfile.isPending} className="w-auto px-6">
        Save changes
      </Button>
    </form>
  );
}