import { useState } from 'react';
import { Link } from 'react-router-dom';
import AuthLayout from '../../layouts/AuthLayout';
import Input from '../../components/ui/Input';
import Button from '../../components/ui/Button';
import Alert from '../../components/ui/Alert';
import { useRegister } from '../../hooks/useAuth';

export default function RegisterPage() {
  const [form, setForm] = useState({
    name: '', email: '', password: '', password_confirmation: '',
  });
  const register = useRegister();

  const errors = register.error?.response?.data?.errors ?? {};
  const generalError = register.error?.response?.data?.message;

  const handleSubmit = (e) => {
    e.preventDefault();
    register.mutate(form);
  };

  return (
    <AuthLayout>
      <h1 className="text-2xl font-bold text-ink-900 mb-1">Create your account</h1>
      <p className="text-sm text-ink-600 mb-6">Start managing your store in minutes.</p>

      {generalError && <Alert>{generalError}</Alert>}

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
        <Input
          label="Password"
          type="password"
          value={form.password}
          onChange={(e) => setForm({ ...form, password: e.target.value })}
          error={errors.password?.[0]}
          required
        />
        <Input
          label="Confirm password"
          type="password"
          value={form.password_confirmation}
          onChange={(e) => setForm({ ...form, password_confirmation: e.target.value })}
          required
        />

        <Button type="submit" loading={register.isPending}>
          Create account
        </Button>
      </form>

      <p className="mt-6 text-center text-sm text-ink-600">
        Already have an account?{' '}
        <Link to="/login" className="text-brand-600 hover:text-brand-700 font-medium">
          Sign in
        </Link>
      </p>
    </AuthLayout>
  );
}