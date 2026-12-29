'use client';

import { useState, useEffect } from 'react';
import { User } from '../src/types';
import { invoiceService } from '../src/services/invoiceService';
import { getRoleLabel } from '../src/utils/formatters';
import LoginForm from '../src/components/LoginForm';
import InvoiceList from '../src/components/InvoiceList';
import InvoiceForm from '../src/components/InvoiceForm';
import InvoiceDetailModal from '../src/components/InvoiceDetailModal';
import {
  AlertCircleIcon,
  CheckCircleIcon,
  CloseIcon,
  LogoutIcon,
  ReceiptIcon,
  UserIcon,
} from '../src/components/Icons';

interface NotificationState {
  type: 'success' | 'error';
  message: string;
}

export default function FaturaUygulamasi() {
  const [user, setUser] = useState<User | null>(null);
  const [invoices, setInvoices] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [editingInvoiceId, setEditingInvoiceId] = useState<number | null>(null);
  const [notification, setNotification] = useState<NotificationState | null>(null);

  // Form temizliği ve veri taşınması için state
  const [selectedInvoiceData, setSelectedInvoiceData] = useState<any>({
    invoiceNumber: '',
    itemName: '',
    quantity: 1,
    price: 0,
  });

  // Modal (Detay) penceresi durumları
  const [activeInvoiceDetails, setActiveInvoiceDetails] = useState<any | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  useEffect(() => {
    const savedUser = sessionStorage.getItem('logged_user');
    if (savedUser) {
      const parsedUser = JSON.parse(savedUser);
      setUser(parsedUser);
      loadInvoices(parsedUser.userId, parsedUser.role);
    }
  }, []);

  const loadInvoices = async (userId: number, role: string) => {
    setLoading(true);
    try {
      const data = await invoiceService.list(userId, role);
      setInvoices(data);
    } catch (error) {
      console.error('Faturalar yüklenirken hata:', error);
      setNotification({
        type: 'error',
        message: 'Faturalar yüklenirken bir sorun oluştu.',
      });
    } finally {
      setLoading(false);
    }
  };

  const handleLoginSuccess = (userData: User) => {
    sessionStorage.setItem('logged_user', JSON.stringify(userData));
    setUser(userData);
    setNotification(null);
    loadInvoices(userData.userId, userData.role);
  };

  const handleFormSubmit = async (formFields: any) => {
    if (!user) return;
    const total = formFields.quantity * formFields.price;

    if (isEditing && editingInvoiceId) {
      // --- PUT: Fatura Güncelleme Aksiyonu ---
      const success = await invoiceService.update({
        invoiceId: editingInvoiceId,
        invoiceNumber: formFields.invoiceNumber,
        invoiceDate: new Date().toISOString(),
        totalAmount: formFields.price,
      });
      if (success) {
        setNotification({
          type: 'success',
          message: 'Fatura başarıyla güncellendi.',
        });
        handleCancelEdit();
        loadInvoices(user.userId, user.role);
      } else {
        setNotification({
          type: 'error',
          message: 'Fatura güncellenirken bir hata oluştu.',
        });
      }
    } else {
      // --- POST: Yeni Fatura Kaydetme Aksiyonu ---
      // Müşteri ve User aynı kişi olduğu için ikisine de giriş yapan kişinin ID'sini gönderiyoruz
      const success = await invoiceService.save({
        invoiceNumber: formFields.invoiceNumber,
        invoiceDate: new Date().toISOString(),
        totalAmount: total,
        customerId: user.userId,
        userId: user.userId,
        invoiceLines: [
          {
            itemName: formFields.itemName,
            quantity: formFields.quantity,
            price: formFields.price,
            userId: user.userId,
          },
        ],
      });

      if (success) {
        setNotification({
          type: 'success',
          message: 'Fatura başarıyla kaydedildi.',
        });
        setSelectedInvoiceData({
          invoiceNumber: '',
          itemName: '',
          quantity: 1,
          price: 0,
        });
        loadInvoices(user.userId, user.role);
      } else {
        setNotification({
          type: 'error',
          message: 'Fatura kaydedilirken bir hata oluştu.',
        });
      }
    }
  };

  const handleStartEdit = (invoice: any) => {
    setIsEditing(true);
    setEditingInvoiceId(invoice.invoiceId);
    setSelectedInvoiceData({
      invoiceNumber: invoice.invoiceNumber,
      itemName: '',
      quantity: 1,
      price: invoice.totalAmount,
    });
  };

  const handleOpenDetails = (invoice: any) => {
    setActiveInvoiceDetails(invoice);
    setIsModalOpen(true);
  };

  const handleCancelEdit = () => {
    setIsEditing(false);
    setEditingInvoiceId(null);
    setSelectedInvoiceData({
      invoiceNumber: '',
      itemName: '',
      quantity: 1,
      price: 0,
    });
  };

  const handleDelete = async (id: number) => {
    if (!user || !confirm('Bu faturayı silmek istediğinize emin misiniz?')) return;
    const success = await invoiceService.delete(id);
    if (success) {
      setNotification({
        type: 'success',
        message: 'Fatura silindi olarak işaretlendi.',
      });
      loadInvoices(user.userId, user.role);
    } else {
      setNotification({
        type: 'error',
        message: 'Fatura silinirken bir hata oluştu.',
      });
    }
  };

  const handleLogout = () => {
    sessionStorage.removeItem('logged_user');
    setUser(null);
    setInvoices([]);
    setNotification(null);
    setIsModalOpen(false);
    setActiveInvoiceDetails(null);
    handleCancelEdit();
  };

  if (!user) return <LoginForm onLoginSuccess={handleLoginSuccess} />;

  const isAdmin = user.role?.toUpperCase() === 'ADMIN';

  return (
    <div className="app-shell">
      {/* Üst Kurumsal Navigasyon Çubuğu */}
      <header className="topbar">
        <div className="topbar-inner">
          <div className="topbar-brand">
            <div className="topbar-logo">
              <ReceiptIcon size={20} />
            </div>
            <div>
              <h1 className="topbar-title">Kurumsal Fatura Takip Sistemi</h1>
              <p className="topbar-subtitle">Fatura yönetim paneli</p>
            </div>
          </div>

          <div className="topbar-right">
            <div className="user-chip">
              <span className="user-chip-icon">
                <UserIcon size={15} />
              </span>
              <span className="user-name">{user.userName}</span>
              <span className={`role-badge ${isAdmin ? 'role-badge-admin' : ''}`}>
                {getRoleLabel(user.role)}
              </span>
            </div>

            <button type="button" className="btn-logout" onClick={handleLogout}>
              <LogoutIcon size={15} />
              <span>Çıkış Yap</span>
            </button>
          </div>
        </div>
      </header>

      {/* Ana Çalışma Alanı */}
      <main className="workspace">
        {notification && (
          <div
            className={`status-banner ${
              notification.type === 'success'
                ? 'status-banner-success'
                : 'status-banner-error'
            }`}
            role="status"
          >
            <div className="status-banner-content">
              {notification.type === 'success' ? (
                <CheckCircleIcon size={18} />
              ) : (
                <AlertCircleIcon size={18} />
              )}
              <span>{notification.message}</span>
            </div>
            <button
              type="button"
              className="status-banner-close"
              onClick={() => setNotification(null)}
              aria-label="Bildirimi kapat"
            >
              <CloseIcon size={16} />
            </button>
          </div>
        )}

        <div className="workspace-grid">
          {/* Sol Taraf: Fatura Listesi */}
          <InvoiceList
            invoices={invoices}
            loading={loading}
            onEdit={handleStartEdit}
            onDelete={handleDelete}
            onViewDetails={handleOpenDetails}
          />

          {/* Sağ Taraf: Fatura Oluşturma / Düzenleme Formu */}
          <InvoiceForm
            isEditing={isEditing}
            initialData={selectedInvoiceData}
            onSubmit={handleFormSubmit}
            onCancel={handleCancelEdit}
          />
        </div>
      </main>

      {/* Fatura Detay Modalı */}
      {isModalOpen && activeInvoiceDetails && (
        <InvoiceDetailModal
          invoice={activeInvoiceDetails}
          onClose={() => setIsModalOpen(false)}
        />
      )}
    </div>
  );
}
