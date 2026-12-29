'use client';

import { useState } from 'react';
import { authService } from '../services/authService';
import { User } from '../types';
import { AlertCircleIcon, LockIcon, ReceiptIcon, UserIcon } from './Icons';

interface LoginFormProps {
  onLoginSuccess: (user: User) => void;
}

export default function LoginForm({ onLoginSuccess }: LoginFormProps) {
  const [userName, setUserName] = useState('');
  const [password, setPassword] = useState('');
  const [errorMessage, setErrorMessage] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage('');
    setIsSubmitting(true);

    try {
      const data = await authService.login(userName, password);
      if (data.success) {
        onLoginSuccess({ userId: data.userId, userName: data.userName, role: data.role });
      } else {
        setErrorMessage('Kullanıcı adı veya şifre hatalı.');
      }
    } catch (error) {
      console.error(error);
      setErrorMessage('Sunucuya bağlanılamadı. Lütfen bağlantınızı kontrol edin.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <main className="login-page">
      <div className="login-card">
        <div className="login-header">
          <div className="login-logo">
            <ReceiptIcon size={24} />
          </div>
          <div>
            <h1 className="login-title">Fatura Takip Sistemi</h1>
            <p className="login-subtitle">Kurumsal yönetim paneline giriş yapın</p>
          </div>
        </div>

        <div className="login-body">
          {errorMessage && (
            <div className="login-error" role="alert">
              <AlertCircleIcon size={16} />
              <span>{errorMessage}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="form-stack">
            <div className="form-group">
              <label htmlFor="login-username" className="form-label">
                Kullanıcı Adı
              </label>
              <div className="input-with-icon">
                <span className="input-icon">
                  <UserIcon size={16} />
                </span>
                <input
                  id="login-username"
                  type="text"
                  className="form-input"
                  placeholder="Kullanıcı adınızı girin"
                  value={userName}
                  autoComplete="username"
                  required
                  onChange={(e) => setUserName(e.target.value)}
                />
              </div>
            </div>

            <div className="form-group">
              <label htmlFor="login-password" className="form-label">
                Şifre
              </label>
              <div className="input-with-icon">
                <span className="input-icon">
                  <LockIcon size={16} />
                </span>
                <input
                  id="login-password"
                  type="password"
                  className="form-input"
                  placeholder="Şifrenizi girin"
                  value={password}
                  autoComplete="current-password"
                  required
                  onChange={(e) => setPassword(e.target.value)}
                />
              </div>
            </div>

            <button type="submit" className="btn btn-primary btn-full" disabled={isSubmitting}>
              {isSubmitting ? 'Giriş yapılıyor...' : 'Giriş Yap'}
            </button>
          </form>

          <p className="login-footer-note">
            Kurumsal Fatura Takip Sistemi &copy; {new Date().getFullYear()}
          </p>
        </div>
      </div>
    </main>
  );
}
