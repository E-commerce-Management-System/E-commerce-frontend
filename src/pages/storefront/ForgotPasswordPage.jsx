import { useState } from 'react';
import { Link } from 'react-router-dom';
import AuthLayout from '../../layouts/AuthLayout';
import Input from '../../components/ui/Input';
import Button from '../../components/ui/Button';
import Alert from '../../components/ui/Alert';
import { useForgotPassword } from '../../hooks/useAuth';

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState('');
  const forgot = useForgotPassword();

  const handleSubmit = (e) => {
    e.preventDefault();
    forgot.mutate({ email });
  };

  return (
    <AuthLayout>
      <h1 className="text-2xl font-bold text-ink-900 mb-1">Reset your password</h1>
      <p className="text-sm text-ink-600 mb-6">
        Enter your email and we'll send you a reset link.
      </p>

      {forgot.isSuccess && (
        <Alert variant="success">Check your email for a reset link.</Alert>
      )}
      {forgot.isError && (
        <Alert>{forgot.error?.response?.data?.message ?? 'Something went wrong.'}</Alert>
      )}

      <form onSubmit={handleSubmit}>
        <Input
          label="Email"
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />
        <Button type="submit" loading={forgot.isPending}>
          Send reset link
        </Button>
      </form>

      <p className="mt-6 text-center text-sm text-ink-600">
        <Link to="/login" className="text-brand-600 hover:text-brand-700 font-medium">
          Back to sign in
        </Link>
      </p>
    </AuthLayout>
  );
}