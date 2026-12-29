'use client';

import { useEffect } from 'react';
import {
  formatCurrencyTR,
  formatDateTimeTR,
  getDisplayInvoiceNumber,
  isDeletedInvoice,
} from '../utils/formatters';
import { CloseIcon } from './Icons';

interface InvoiceDetailModalProps {
  invoice: any;
  onClose: () => void;
}

export default function InvoiceDetailModal({ invoice, onClose }: InvoiceDetailModalProps) {
  // Escape tuşu ile modalı kapatma desteği
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  const deleted = isDeletedInvoice(invoice.invoiceNumber);
  const displayNumber = getDisplayInvoiceNumber(invoice.invoiceNumber);
  const invoiceLines = Array.isArray(invoice.invoiceLines) ? invoice.invoiceLines : [];

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="invoice-detail-title"
      onClick={onClose}
    >
      <div className="modal-card" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <div>
            <h3 id="invoice-detail-title" className="modal-title">
              Fatura Detayı
            </h3>
            <div className="modal-subtitle-row">
              <span className="modal-invoice-number tabular-nums">{displayNumber}</span>
              {deleted && <span className="badge-deleted">Silindi</span>}
            </div>
          </div>

          <button
            type="button"
            className="modal-close-btn"
            onClick={onClose}
            aria-label="Kapat"
          >
            <CloseIcon size={18} />
          </button>
        </div>

        <div className="modal-body">
          <div className="modal-meta-grid">
            <div className="modal-meta-card">
              <span className="modal-meta-label">Müşteri Unvanı</span>
              <span className="modal-meta-value">
                {invoice.customerTitle || 'Belirtilmemiş'}
              </span>
            </div>

            <div className="modal-meta-card">
              <span className="modal-meta-label">Fatura Tarihi</span>
              <span className="modal-meta-value tabular-nums">
                {formatDateTimeTR(invoice.invoiceDate)}
              </span>
            </div>

            <div className="modal-meta-card modal-meta-card-highlight">
              <span className="modal-meta-label">Toplam Tutar</span>
              <span className="modal-meta-value tabular-nums">
                {formatCurrencyTR(invoice.totalAmount)}
              </span>
            </div>
          </div>

          <div>
            <h4 className="modal-section-title">Fatura Kalemleri</h4>

            {invoiceLines.length > 0 ? (
              <div className="modal-table-wrap">
                <table className="modal-lines-table">
                  <thead>
                    <tr>
                      <th>Ürün / Hizmet</th>
                      <th className="amount-col">Adet</th>
                      <th className="amount-col">Birim Fiyat</th>
                    </tr>
                  </thead>
                  <tbody>
                    {invoiceLines.map((line: any, index: number) => {
                      const quantity = line.quentity || line.Quentity || line.quantity || 0;
                      const unitPrice = invoice.totalAmount / (quantity || 1);

                      return (
                        <tr key={index}>
                          <td>{line.itemName || line.ItemName || '-'}</td>
                          <td className="amount-col tabular-nums">{quantity}</td>
                          <td className="amount-col tabular-nums">
                            {formatCurrencyTR(unitPrice)}
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            ) : (
              <p className="modal-empty-lines">
                Bu faturaya ait ürün veya hizmet kalemi bulunmamaktadır.
              </p>
            )}
          </div>
        </div>

        <div className="modal-footer">
          <button type="button" className="btn btn-secondary" onClick={onClose}>
            Kapat
          </button>
        </div>
      </div>
    </div>
  );
}
