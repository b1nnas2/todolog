import { useState } from 'react';
import { Navigate, useLocation, useNavigate } from 'react-router-dom';
import Button from '../components/Button';
import Card from '../components/Card';
import Input from '../components/Input';
import { useAuth } from '../contexts/AuthContext';
import { useToast } from '../contexts/ToastContext';
import { toErrorMessage } from '../lib/errors';

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validate({ email, password }) {
  const errors = {};
  if (!email.trim()) errors.email = '이메일을 입력해주세요.';
  else if (!EMAIL_RE.test(email)) errors.email = '이메일 형식이 올바르지 않습니다.';
  if (!password) errors.password = '비밀번호를 입력해주세요.';
  else if (password.length < 6) errors.password = '비밀번호는 6자 이상이어야 합니다.';
  return errors;
}

export default function LoginPage() {
  const { user, signIn, signUp } = useAuth();
  const { showToast } = useToast();
  const navigate = useNavigate();
  const location = useLocation();
  const from = location.state?.from?.pathname ?? '/todos';

  const [mode, setMode] = useState('login'); // 'login' | 'signup'
  const [form, setForm] = useState({ email: '', password: '' });
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState(null);
  const [notice, setNotice] = useState(null);

  if (user) return <Navigate to={from} replace />;

  const isLogin = mode === 'login';

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: undefined }));
  };

  const switchMode = () => {
    setMode(isLogin ? 'signup' : 'login');
    setErrors({});
    setSubmitError(null);
    setNotice(null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const nextErrors = validate(form);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    setSubmitting(true);
    setSubmitError(null);
    setNotice(null);
    try {
      if (isLogin) {
        await signIn(form.email, form.password);
        showToast('로그인되었습니다.');
        navigate(from, { replace: true });
      } else {
        const { needsEmailConfirm } = await signUp(form.email, form.password);
        if (needsEmailConfirm) {
          setNotice('가입 확인 메일을 보냈습니다. 메일의 링크를 누른 뒤 로그인해주세요.');
          setMode('login');
        } else {
          showToast('회원가입이 완료되었습니다.');
          navigate(from, { replace: true });
        }
      }
    } catch (err) {
      setSubmitError(toErrorMessage(err));
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="auth-wrap">
      <Card as="form" className="form auth-card" onSubmit={handleSubmit} noValidate>
        <h1>{isLogin ? '로그인' : '회원가입'}</h1>
        {location.state?.from && (
          <p className="muted small">이 페이지는 로그인 후 이용할 수 있습니다.</p>
        )}
        {notice && <div className="alert alert-info">{notice}</div>}
        {submitError && (
          <div className="alert alert-error" role="alert">
            {submitError}
          </div>
        )}
        <Input
          id="email"
          name="email"
          type="email"
          label="이메일"
          autoComplete="email"
          value={form.email}
          onChange={handleChange}
          error={errors.email}
        />
        <Input
          id="password"
          name="password"
          type="password"
          label="비밀번호"
          autoComplete={isLogin ? 'current-password' : 'new-password'}
          value={form.password}
          onChange={handleChange}
          error={errors.password}
        />
        <Button type="submit" loading={submitting} loadingText="처리 중…">
          {isLogin ? '로그인' : '가입하기'}
        </Button>
        <button type="button" className="link-button" onClick={switchMode}>
          {isLogin ? '계정이 없나요? 회원가입' : '이미 계정이 있나요? 로그인'}
        </button>
      </Card>
    </div>
  );
}
