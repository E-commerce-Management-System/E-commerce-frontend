import { useState } from 'react';
import Input from '../ui/Input';
import Button from '../ui/Button';
import { useChangePassword } from '../../hooks/useProfile';

const EMPTY = { current_password: '', password: '', password_confirmation: '' };

export default function ChangePasswordForm() {
  const [form, setForm] = useState(EMPTY);
  const changePassword = useChangePassword();

  const errors = changePassword.error?.response?.data?.errors ?? {};

  const handleSubmit = (e) => {
    e.preventDefault();
    changePassword.mutate(form, { onSuccess: () => setForm(EMPTY) });
  };

  return (
    <form onSubmit={handleSubmit}>
      <Input
        label="Current password"
        type="password"
        value={form.current_password}
        onChange={(e) => setForm({ ...form, current_password: e.target.value })}
        error={errors.current_password?.[0]}
        required
      />
      <Input
        label="New password"
        type="password"
        value={form.password}
        onChange={(e) => setForm({ ...form, password: e.target.value })}
        error={errors.password?.[0]}
        required
      />
      <Input
        label="Confirm new password"
        type="password"
        value={form.password_confirmation}
        onChange={(e) => setForm({ ...form, password_confirmation: e.target.value })}
        required
      />

      <Button type="submit" loading={changePassword.isPending} className="w-auto px-6">
        Change password
      </Button>
    </form>
  );
}