import React from 'react';
import { formatDateDisplay } from '../utils/dates.js';

function StageBadge({ stage, overdue, bankStatus }) {
  const status = bankStatus ? ` (${bankStatus})` : '';
  return (
    <div className="badge-row">
      <span className={`badge badge-${stage.replace(/\s+/g, '-').toLowerCase()}`}>
        {stage}
        {status}
      </span>
      {overdue ? <span className="badge badge-overdue">Overdue</span> : null}
    </div>
  );
}

export default function ChequeTable({ rows, onRowClick, loading }) {
  if (loading) {
    return (
      <div className="card table-card">
        <div className="skeleton-table">
          <div className="skeleton-row" />
          <div className="skeleton-row" />
          <div className="skeleton-row" />
        </div>
      </div>
    );
  }

  return (
    <div className="card table-card">
      <div className="table-wrapper">
        <table>
          <thead>
            <tr>
              <th>Cheque ID</th>
              <th>Company</th>
              <th>Firm</th>
              <th>City</th>
              <th>Cheque No</th>
              <th>Bank</th>
              <th>Amount</th>
              <th>Due Date (User)</th>
              <th>Due Date (OCR)</th>
              <th>Stage</th>
              <th>Presenting</th>
              <th>Clearance</th>
            </tr>
          </thead>
          <tbody>
            {rows.length === 0 ? (
              <tr>
                <td colSpan={12} className="empty-cell">
                  No cheques found.
                </td>
              </tr>
            ) : (
              rows.map((row) => (
                <tr key={row.chequeId} onClick={() => onRowClick(row)}>
                  <td className="mono">{row.chequeId}</td>
                  <td>{row.companyName}</td>
                  <td>{row.firmName}</td>
                  <td>{row.city}</td>
                  <td className="mono">{row.chequeNo6}</td>
                  <td>{row.bankName}</td>
                  <td className="mono">{row.chequeAmount}</td>
                  <td>{formatDateDisplay(row.currentDueDate || row.dueDateUser)}</td>
                  <td>{formatDateDisplay(row.dueDateOcr)}</td>
                  <td>
                    <StageBadge
                      stage={row.currentStage}
                      overdue={row.overdue}
                      bankStatus={row.bankStatus}
                    />
                  </td>
                  <td>{formatDateDisplay(row.presentingDate)}</td>
                  <td>{formatDateDisplay(row.clearanceDate)}</td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
