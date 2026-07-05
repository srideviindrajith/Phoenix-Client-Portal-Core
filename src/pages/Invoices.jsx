import React, { useState } from 'react';
import { 
  Receipt, 
  Eye, 
  Download, 
  Printer, 
  X, 
  CheckCircle, 
  AlertCircle, 
  Clock 
} from 'lucide-react';

export default function Invoices({ invoices }) {
  const [filter, setFilter] = useState('All');
  const [selectedInvoice, setSelectedInvoice] = useState(null);
  
  // Simulated download notification
  const [downloadingInv, setDownloadingInv] = useState(null);
  const [dlProgress, setDlProgress] = useState(0);

  // Statistics calculation
  const totalBilled = invoices.reduce((sum, inv) => sum + inv.amount, 0);
  const totalPaid = invoices.filter(i => i.status === 'Paid').reduce((sum, inv) => sum + inv.amount, 0);
  const totalPending = invoices.filter(i => i.status === 'Pending' || i.status === 'Overdue').reduce((sum, inv) => sum + inv.amount, 0);

  // Filter invoices
  const filteredInvoices = invoices.filter(inv => {
    if (filter === 'All') return true;
    return inv.status === filter;
  });

  const formatCurrency = (val) => {
    return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(val);
  };

  const handleDownloadPDF = (inv) => {
    if (downloadingInv) return;
    
    setDownloadingInv(inv.number);
    setDlProgress(0);
    
    const interval = setInterval(() => {
      setDlProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(() => setDownloadingInv(null), 1000);
          return 100;
        }
        return prev + 20;
      });
    }, 100);
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="page-container animate-fade-in">
      <div style={{ textAlign: 'left', marginBottom: '28px' }}>
        <h2 style={{ fontSize: '1.8rem', fontWeight: 700, marginBottom: '6px' }}>Billing & Invoices</h2>
        <p style={{ color: 'var(--text-secondary)', fontSize: '0.92rem' }}>
          Access your statement history, inspect invoice files, and download PDFs.
        </p>
      </div>

      {/* Floating Download Toast */}
      {downloadingInv && (
        <div 
          className="glass-panel" 
          style={{ 
            position: 'fixed', 
            bottom: '24px', 
            right: '24px', 
            padding: '16px 20px', 
            zIndex: 1000, 
            display: 'flex', 
            flexDirection: 'column', 
            gap: '8px', 
            width: '280px',
            border: '1px solid var(--primary)',
            background: '#09090b',
            boxShadow: '0 10px 30px rgba(249,115,22,0.15)'
          }}
        >
          <div style={{ display: 'flex', justifyItems: 'center', justifyContent: 'space-between', fontSize: '0.82rem' }}>
            <span style={{ fontWeight: 600 }}>
              Generating Invoice PDF ({downloadingInv})
            </span>
            <span style={{ color: 'var(--primary)', fontWeight: 700 }}>{dlProgress}%</span>
          </div>
          <div className="progress-bar-bg" style={{ height: '4px' }}>
            <div className="progress-bar-fill" style={{ width: `${dlProgress}%` }}></div>
          </div>
        </div>
      )}

      {/* Statistics Header */}
      <div className="invoices-stats">
        <div className="glass-panel" style={{ padding: '20px', textAlign: 'left' }}>
          <div style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', marginBottom: '4px' }}>Total Contract Billing</div>
          <h3 style={{ fontSize: '1.6rem', fontWeight: 700 }}>{formatCurrency(totalBilled)}</h3>
          <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)', marginTop: '4px' }}>Across all service phases</div>
        </div>
        <div className="glass-panel" style={{ padding: '20px', textAlign: 'left' }}>
          <div style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', marginBottom: '4px' }}>Total Amount Paid</div>
          <h3 style={{ fontSize: '1.6rem', fontWeight: 700, color: 'var(--success)' }}>{formatCurrency(totalPaid)}</h3>
          <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)', marginTop: '4px' }}>Payments captured and verified</div>
        </div>
        <div className="glass-panel" style={{ padding: '20px', textAlign: 'left' }}>
          <div style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', marginBottom: '4px' }}>Total Pending Balance</div>
          <h3 style={{ fontSize: '1.6rem', fontWeight: 700, color: totalPending > 0 ? 'var(--warning)' : 'inherit' }}>
            {formatCurrency(totalPending)}
          </h3>
          <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)', marginTop: '4px' }}>Awaiting client dispatch approval</div>
        </div>
      </div>

      {/* Filter and Table Section */}
      <div className="glass-panel" style={{ padding: '24px', textAlign: 'left' }}>
        <div className="invoice-filter-bar">
          <div className="invoice-filters">
            {['All', 'Paid', 'Pending', 'Overdue'].map(fState => (
              <button 
                key={fState}
                className={`invoice-filter-btn ${filter === fState ? 'active' : ''}`}
                onClick={() => setFilter(fState)}
              >
                {fState}
              </button>
            ))}
          </div>
          <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
            Showing <strong>{filteredInvoices.length}</strong> statements
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="file-table" style={{ width: '100%' }}>
            <thead>
              <tr>
                <th>Invoice ID</th>
                <th>Issued Date</th>
                <th>Due Date</th>
                <th>Total Sum</th>
                <th>Status</th>
                <th style={{ textAlign: 'right' }}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredInvoices.map((inv) => (
                <tr key={inv.id}>
                  <td>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                      <Receipt size={16} style={{ color: 'var(--primary)' }} />
                      <span style={{ fontWeight: 600 }}>{inv.number}</span>
                    </div>
                  </td>
                  <td>{inv.issuedDate}</td>
                  <td>{inv.dueDate}</td>
                  <td style={{ fontWeight: 700 }}>{formatCurrency(inv.amount)}</td>
                  <td>
                    <span className={`badge ${
                      inv.status === 'Paid' ? 'badge-success' : 
                      inv.status === 'Pending' ? 'badge-warning' : 'badge-danger'
                    }`}>
                      {inv.status === 'Paid' && <CheckCircle size={12} />}
                      {inv.status === 'Pending' && <Clock size={12} />}
                      {inv.status === 'Overdue' && <AlertCircle size={12} />}
                      {inv.status}
                    </span>
                  </td>
                  <td>
                    <div style={{ display: 'flex', gap: '8px', justifyContent: 'flex-end' }}>
                      <button 
                        className="btn-icon" 
                        title="Quick View Invoice"
                        onClick={() => setSelectedInvoice(inv)}
                      >
                        <Eye size={15} />
                      </button>
                      <button 
                        className="btn-icon" 
                        title="Download PDF Copy"
                        onClick={() => handleDownloadPDF(inv)}
                      >
                        <Download size={15} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
              {filteredInvoices.length === 0 && (
                <tr>
                  <td colSpan="6" style={{ textAlign: 'center', padding: '30px', color: 'var(--text-muted)' }}>
                    No invoices matching the "{filter}" category found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Invoice Detail Modal */}
      {selectedInvoice && (
        <div className="invoice-modal">
          <div className="invoice-modal-overlay" onClick={() => setSelectedInvoice(null)}></div>
          <div className="invoice-modal-content">
            <div className="invoice-modal-header">
              <h3 style={{ fontSize: '1.2rem', color: '#fff' }}>Statement Details: {selectedInvoice.number}</h3>
              <div style={{ display: 'flex', gap: '8px' }}>
                <button className="btn-secondary" style={{ padding: '6px 12px', fontSize: '0.8rem' }} onClick={handlePrint}>
                  <Printer size={14} /> Print
                </button>
                <button className="btn-primary" style={{ padding: '6px 12px', fontSize: '0.8rem' }} onClick={() => handleDownloadPDF(selectedInvoice)}>
                  <Download size={14} /> Save PDF
                </button>
                <button className="btn-icon" onClick={() => setSelectedInvoice(null)} style={{ width: '32px', height: '32px' }}>
                  <X size={16} />
                </button>
              </div>
            </div>

            <div className="invoice-modal-body">
              {/* Actual printable document style */}
              <div className="inv-doc-header">
                <div>
                  <div className="inv-doc-logo">PHOENIXAI STUDIO</div>
                  <div style={{ color: '#6b7280', fontSize: '0.85rem', marginTop: '4px' }}>AI Model Engineering & Solutions</div>
                </div>
                <div>
                  <div className="inv-doc-title">INVOICE</div>
                  <div style={{ color: '#111', fontWeight: 700, textAlign: 'right', fontSize: '1.1rem' }}>{selectedInvoice.number}</div>
                </div>
              </div>

              <div className="inv-doc-meta-row">
                <div>
                  <div className="inv-doc-address-title">Prepared For:</div>
                  <div className="inv-doc-address-body" style={{ fontWeight: 700, color: '#111' }}>
                    {selectedInvoice.billingAddress.company}
                  </div>
                  <div className="inv-doc-address-body">
                    {selectedInvoice.billingAddress.address}
                  </div>
                  <div className="inv-doc-address-body" style={{ fontSize: '0.85rem', marginTop: '4px' }}>
                    {selectedInvoice.billingAddress.email}
                  </div>
                </div>

                <div className="inv-doc-details">
                  <div className="inv-doc-address-title" style={{ textAlign: 'right' }}>Invoice Meta:</div>
                  <div className="inv-doc-details-item">
                    <span>Issued Date:</span>
                    <span>{selectedInvoice.issuedDate}</span>
                  </div>
                  <div className="inv-doc-details-item">
                    <span>Due Date:</span>
                    <span>{selectedInvoice.dueDate}</span>
                  </div>
                  <div className="inv-doc-details-item">
                    <span>Method:</span>
                    <span>{selectedInvoice.paymentMethod}</span>
                  </div>
                  <div className="inv-doc-details-item">
                    <span>Status:</span>
                    <span style={{ 
                      fontWeight: 700, 
                      color: selectedInvoice.status === 'Paid' ? '#10b981' : 
                             selectedInvoice.status === 'Pending' ? '#f59e0b' : '#ef4444' 
                    }}>
                      {selectedInvoice.status.toUpperCase()}
                    </span>
                  </div>
                </div>
              </div>

              <div className="overflow-x-auto">
                <table className="inv-doc-table" style={{ minWidth: '550px' }}>
                  <thead>
                    <tr>
                      <th style={{ textAlign: 'left', width: '60%' }}>Item Description</th>
                      <th style={{ textAlign: 'center' }}>Qty</th>
                      <th style={{ textAlign: 'right' }}>Unit Rate</th>
                      <th style={{ textAlign: 'right' }}>Total Amount</th>
                    </tr>
                  </thead>
                  <tbody>
                    {selectedInvoice.items.map((item, idx) => (
                      <tr key={idx}>
                        <td style={{ fontWeight: 600 }}>{item.description}</td>
                        <td style={{ textAlign: 'center' }}>{item.qty}</td>
                        <td style={{ textAlign: 'right' }}>{formatCurrency(item.rate)}</td>
                        <td style={{ textAlign: 'right', fontWeight: 700 }}>{formatCurrency(item.amount)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <div className="inv-doc-totals">
                <div className="inv-doc-totals-row">
                  <span>Subtotal:</span>
                  <span>{formatCurrency(selectedInvoice.amount)}</span>
                </div>
                <div className="inv-doc-totals-row">
                  <span>Tax (0%):</span>
                  <span>$0.00</span>
                </div>
                <div className="inv-doc-totals-row grand-total">
                  <span>Grand Total:</span>
                  <span>{formatCurrency(selectedInvoice.amount)}</span>
                </div>
              </div>

              <div className="inv-doc-footer">
                <p>Thank you for partnering with PhoenixAI Studio. We appreciate your enterprise business.</p>
                <p style={{ marginTop: '4px' }}>If you have any billing inquiries, email billing@phoenixai.studio</p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
