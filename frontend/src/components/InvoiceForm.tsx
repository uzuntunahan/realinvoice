'use client';

import { useState, useEffect } from 'react';
import { formatCurrencyTR } from '../utils/formatters';
import { EditIcon, PlusIcon } from './Icons';

interface InvoiceFormProps {
  isEditing: boolean;
  initialData: any;
  onSubmit: (formData: any) => void;
  onCancel: () => void;
}

export default function InvoiceForm({
  isEditing,
  initialData,
  onSubmit,
  onCancel,
}: InvoiceFormProps) {
  const [formData, setFormData] = useState({
    invoiceNumber: '',
    itemName: '',
    quantity: 1,
    price: 0,
  });

  useEffect(() => {
    if (initialData) {
      setFormData(initialData);
    } else {
      setFormData({ invoiceNumber: '', itemName: '', quantity: 1, price: 0 });
    }
  }, [initialData]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(formData);
  };

  // Yeni fatura eklenirken toplam tutar önizlemesi (kayıt hesabıyla birebir aynı)
  const calculatedTotal = (Number(formData.quantity) || 0) * (Number(formData.price) || 0);

  return (
    <section
      className={`panel panel-sticky ${isEditing ? 'panel-editing' : ''}`}
      aria-labelledby="invoice-form-heading"
    >
      <div className="panel-header">
        <div>
          <h2 id="invoice-form-heading" className="panel-title">
            {isEditing ? 'Faturayı Düzenle' : 'Yeni Fatura Oluştur'}
          </h2>
          <p className="panel-subtitle">
            {isEditing
              ? 'Seçili faturanın numara ve tutar bilgisini güncelleyin'
              : 'Yeni bir fatura ve ürün/hizmet kalemi kaydedin'}
          </p>
        </div>
        {isEditing && <span className="badge-editing">Düzenleme Modu</span>}
      </div>

      <div className="panel-body">
        <form onSubmit={handleSubmit} className="form-stack">
          <div className="form-group">
            <label htmlFor="invoice-number" className="form-label">
              Fatura Numarası / Kodu
            </label>
            <input
              id="invoice-number"
              type="text"
              className="form-input"
              placeholder="Örn: FTR-2026-001"
              value={formData.invoiceNumber}
              required
              onChange={(e) => setFormData({ ...formData, invoiceNumber: e.target.value })}
            />
          </div>

          {/* Kullanıcı güncelleme yapmıyorsa ürün satır bilgilerini girebilir */}
          {!isEditing && (
            <>
              <h3 className="form-section-title">Ürün / Hizmet Kalemi</h3>

              <div className="form-group">
                <label htmlFor="item-name" className="form-label">
                  Ürün / Hizmet Adı
                </label>
                <input
                  id="item-name"
                  type="text"
                  className="form-input"
                  placeholder="Örn: Sunucu Barındırma Bedeli"
                  value={formData.itemName}
                  required
                  onChange={(e) => setFormData({ ...formData, itemName: e.target.value })}
                />
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="item-quantity" className="form-label">
                    Adet
                  </label>
                  <input
                    id="item-quantity"
                    type="number"
                    className="form-input tabular-nums"
                    value={formData.quantity}
                    min="1"
                    required
                    onChange={(e) =>
                      setFormData({ ...formData, quantity: Number(e.target.value) })
                    }
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="item-price" className="form-label">
                    Birim Fiyat (₺)
                  </label>
                  <input
                    id="item-price"
                    type="number"
                    step="0.01"
                    min="0"
                    className="form-input tabular-nums"
                    placeholder="0,00"
                    value={formData.price || ''}
                    required
                    onChange={(e) =>
                      setFormData({ ...formData, price: Number(e.target.value) })
                    }
                  />
                </div>
              </div>

              <div className="form-total-box">
                <span className="form-total-label">Hesaplanan Toplam</span>
                <span className="form-total-value tabular-nums">
                  {formatCurrencyTR(calculatedTotal)}
                </span>
              </div>
            </>
          )}

          {isEditing && (
            <div className="form-group">
              <label htmlFor="edit-total-price" className="form-label">
                Toplam Tutar (₺)
              </label>
              <input
                id="edit-total-price"
                type="number"
                step="0.01"
                min="0"
                className="form-input tabular-nums"
                placeholder="0,00"
                value={formData.price || ''}
                required
                onChange={(e) =>
                  setFormData({ ...formData, price: Number(e.target.value) })
                }
              />
            </div>
          )}

          <div className="form-actions">
            <button
              type="submit"
              className={`btn ${isEditing ? 'btn-warning' : 'btn-primary'}`}
            >
              {isEditing ? <EditIcon size={16} /> : <PlusIcon size={16} />}
              <span>{isEditing ? 'Değişiklikleri Kaydet' : 'Faturayı Kaydet'}</span>
            </button>

            {isEditing && (
              <button type="button" className="btn btn-secondary" onClick={onCancel}>
                İptal
              </button>
            )}
          </div>
        </form>
      </div>
    </section>
  );
}
