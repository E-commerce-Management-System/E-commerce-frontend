import { useState } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import { authApi } from '../../api/auth/authApi';

export default function ResetPasswordPage() {
    const [searchParams] = useSearchParams();
    const navigate = useNavigate();

    // Get token and email from the URL
    const token = searchParams.get('token');
    const email = searchParams.get('email');

    const [password, setPassword] = useState('');
    const [passwordConfirmation, setPasswordConfirmation] = useState('');

    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const [success, setSuccess] = useState('');

    const handleSubmit = async (e) => {
        e.preventDefault();

        setError('');
        setSuccess('');

        // Check token and email
        if (!token || !email) {
            setError('តំណ Reset Password មិនត្រឹមត្រូវ ឬបាត់ Token/Email។');
            return;
        }

        // Check password length
        if (password.length < 8) {
            setError('Password ត្រូវមានយ៉ាងហោចណាស់ 8 តួអក្សរ។');
            return;
        }

        // Check password confirmation
        if (password !== passwordConfirmation) {
            setError('Password និង Confirm Password មិនដូចគ្នាទេ។');
            return;
        }

        try {
            setLoading(true);

            await authApi.resetPassword({
                token: token,
                email: email,
                password: password,
                password_confirmation: passwordConfirmation,
            });

            setSuccess(
                'Password របស់អ្នកត្រូវបានប្តូរដោយជោគជ័យ! កំពុងទៅ Login...'
            );

            setPassword('');
            setPasswordConfirmation('');

            // Go to login after 2 seconds
            setTimeout(() => {
                navigate('/login');
            }, 2000);

        } catch (err) {
            console.error('Reset password error:', err);

            const message =
                err.response?.data?.message ||
                err.response?.data?.error ||
                err.response?.data?.errors?.email?.[0] ||
                'មិនអាចប្តូរ Password បានទេ។ Token អាចផុតកំណត់ ឬមិនត្រឹមត្រូវ។';

            setError(message);

        } finally {
            setLoading(false);
        }
    };

    return (
        <div
            style={{
                minHeight: '100vh',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                background: '#f5f5f5',
                padding: '20px',
            }}
        >
            <div
                style={{
                    width: '100%',
                    maxWidth: '450px',
                    background: '#ffffff',
                    padding: '32px',
                    borderRadius: '10px',
                    boxShadow: '0 4px 20px rgba(0, 0, 0, 0.1)',
                }}
            >
                <h1
                    style={{
                        marginBottom: '10px',
                        textAlign: 'center',
                    }}
                >
                    Reset Password
                </h1>

                <p
                    style={{
                        color: '#666',
                        marginBottom: '25px',
                        textAlign: 'center',
                    }}
                >
                    បញ្ចូល Password ថ្មីរបស់អ្នក។
                </p>

                {/* Error */}
                {error && (
                    <div
                        style={{
                            padding: '12px',
                            marginBottom: '20px',
                            background: '#fee2e2',
                            color: '#b91c1c',
                            borderRadius: '6px',
                        }}
                    >
                        {error}
                    </div>
                )}

                {/* Success */}
                {success && (
                    <div
                        style={{
                            padding: '12px',
                            marginBottom: '20px',
                            background: '#dcfce7',
                            color: '#15803d',
                            borderRadius: '6px',
                        }}
                    >
                        {success}
                    </div>
                )}

                <form onSubmit={handleSubmit}>

                    {/* Email */}
                    <div style={{ marginBottom: '18px' }}>
                        <label
                            style={{
                                display: 'block',
                                marginBottom: '7px',
                                fontWeight: '600',
                            }}
                        >
                            Email
                        </label>

                        <input
                            type="email"
                            value={email || ''}
                            disabled
                            style={{
                                width: '100%',
                                padding: '12px',
                                border: '1px solid #ccc',
                                borderRadius: '6px',
                                boxSizing: 'border-box',
                                background: '#f3f4f6',
                            }}
                        />
                    </div>

                    {/* New Password */}
                    <div style={{ marginBottom: '18px' }}>
                        <label
                            htmlFor="password"
                            style={{
                                display: 'block',
                                marginBottom: '7px',
                                fontWeight: '600',
                            }}
                        >
                            New Password
                        </label>

                        <input
                            id="password"
                            type="password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            placeholder="Enter new password"
                            required
                            minLength={8}
                            disabled={loading}
                            style={{
                                width: '100%',
                                padding: '12px',
                                border: '1px solid #ccc',
                                borderRadius: '6px',
                                boxSizing: 'border-box',
                            }}
                        />
                    </div>

                    {/* Confirm Password */}
                    <div style={{ marginBottom: '22px' }}>
                        <label
                            htmlFor="password_confirmation"
                            style={{
                                display: 'block',
                                marginBottom: '7px',
                                fontWeight: '600',
                            }}
                        >
                            Confirm Password
                        </label>

                        <input
                            id="password_confirmation"
                            type="password"
                            value={passwordConfirmation}
                            onChange={(e) =>
                                setPasswordConfirmation(e.target.value)
                            }
                            placeholder="Confirm new password"
                            required
                            minLength={8}
                            disabled={loading}
                            style={{
                                width: '100%',
                                padding: '12px',
                                border: '1px solid #ccc',
                                borderRadius: '6px',
                                boxSizing: 'border-box',
                            }}
                        />
                    </div>

                    {/* Submit */}
                    <button
                        type="submit"
                        disabled={loading}
                        style={{
                            width: '100%',
                            padding: '13px',
                            border: 'none',
                            borderRadius: '6px',
                            background: '#2563eb',
                            color: '#fff',
                            fontSize: '16px',
                            cursor: loading
                                ? 'not-allowed'
                                : 'pointer',
                        }}
                    >
                        {loading
                            ? 'Resetting...'
                            : 'Reset Password'}
                    </button>
                </form>
            </div>
        </div>
    );
}