'use client';

import {
  formatCurrencyTR,
  formatDateTR,
  getDisplayInvoiceNumber,
  isDeletedInvoice,
} from '../utils/formatters';
import { EditIcon, EyeIcon, FileTextIcon, TrashIcon } from './Icons';

interface InvoiceListProps {
  invoices: any[];
  loading: boolean;
  onEdit: (invoice: any) => void;
  onDelete: (id: number) => void;
  onViewDetails: (invoice: any) => void;
}

export default function InvoiceList({
  invoices,
  loading,
  onEdit,
  onDelete,
  onViewDetails,
}: InvoiceListProps) {
  return (
    <section className="panel" aria-labelledby="invoice-list-heading">
      <div className="panel-header">
        <div>
          <h2 id="invoice-list-heading" className="panel-title">
            Fatura Listesi
          </h2>
          <p className="panel-subtitle">
            Kayıtlı faturaları görüntüleyin, düzenleyin veya detaylarını inceleyin
          </p>
        </div>
      </div>

      {loading ? (
        <div className="loading-state">
          <div className="spinner" aria-hidden="true" />
          <span>Faturalar yükleniyor...</span>
        </div>
      ) : invoices.length === 0 ? (
        <div className="empty-state">
          <div className="empty-icon-wrap">
            <FileTextIcon size={24} />
          </div>
          <p className="empty-title">Henüz fatura kaydı bulunmuyor.</p>
          <p className="empty-text">
            Sağdaki formu kullanarak ilk faturanızı oluşturabilirsiniz.
          </p>
        </div>
      ) : (
        <div className="table-responsive">
          <table className="invoice-table">
            <thead>
              <tr>
                <th>Fatura No</th>
                <th>Müşteri Unvanı</th>
                <th className="amount-col">Toplam Tutar</th>
                <th>Tarih</th>
                <th className="actions-col">İşlemler</th>
              </tr>
            </thead>
            <tbody>
              {invoices.map((invoice, index) => {
                // Soft Delete ile işaretlenen faturaları görsel olarak ayırıyoruz
                const deleted = isDeletedInvoice(invoice.invoiceNumber);
                const displayNumber = getDisplayInvoiceNumber(invoice.invoiceNumber);

                return (
                  <tr
                    key={invoice.invoiceId || index}
                    className={deleted ? 'invoice-row-deleted' : ''}
                  >
                    <td>
                      <div className="invoice-no-wrap">
                        <span className="invoice-no-text tabular-nums">{displayNumber}</span>
                        {deleted && <span className="badge-deleted">Silindi</span>}
                      </div>
                    </td>
                    <td className="customer-cell">
                      {invoice.customerTitle || 'Belirtilmemiş'}
                    </td>
                    <td className="amount-col">
                      <span className="amount-value tabular-nums">
                        {formatCurrencyTR(invoice.totalAmount)}
                      </span>
                    </td>
                    <td className="date-cell tabular-nums">
                      {formatDateTR(invoice.invoiceDate)}
                    </td>
                    <td className="actions-col">
                      <div className="actions-group">
                        <button
                          type="button"
                          className="btn-action btn-action-detail"
                          onClick={() => onViewDetails(invoice)}
                          title="Fatura detayını görüntüle"
                        >
                          <EyeIcon size={14} />
                          <span>Detay</span>
                        </button>
                        <button
                          type="button"
                          className="btn-action btn-action-edit"
                          onClick={() => onEdit(invoice)}
                          title="Faturayı düzenle"
                        >
                          <EditIcon size={14} />
                          <span>Düzenle</span>
                        </button>
                        <button
                          type="button"
                          className="btn-action btn-action-delete"
                          onClick={() => onDelete(invoice.invoiceId)}
                          title="Faturayı sil"
                        >
                          <TrashIcon size={14} />
                          <span>Sil</span>
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}
