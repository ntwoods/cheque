import React from 'react';

const STAGES = [
  '',
  'Collected from Dealer',
  'Received at MDO',
  'At Calling Level',
  'Pending for Deposit',
  'At Bank',
  'Cleared',
];

export default function Filters({ filters, onChange, onSearch, onReset }) {
  return (
    <div className="card filters">
      <div className="filters-grid">
        <label>
          Company
          <select
            value={filters.companyName}
            onChange={(event) => onChange('companyName', event.target.value)}
          >
            <option value="">All</option>
            <option value="NT Woods">NT Woods</option>
            <option value="Nextree">Nextree</option>
          </select>
        </label>
        <label>
          Firm Name
          <input
            type="text"
            value={filters.firmName}
            onChange={(event) => onChange('firmName', event.target.value)}
            placeholder="Search firm"
          />
        </label>
        <label>
          Cheque No
          <input
            type="text"
            value={filters.chequeNo}
            onChange={(event) => onChange('chequeNo', event.target.value.replace(/\D/g, ''))}
            placeholder="Digits only"
            maxLength={6}
          />
        </label>
        <label>
          Bank
          <input
            type="text"
            value={filters.bankName}
            onChange={(event) => onChange('bankName', event.target.value)}
            placeholder="Search bank"
          />
        </label>
        <label>
          Stage
          <select value={filters.stage} onChange={(event) => onChange('stage', event.target.value)}>
            {STAGES.map((stage) => (
              <option key={stage || 'all'} value={stage}>
                {stage || 'All'}
              </option>
            ))}
          </select>
        </label>
      </div>
      <div className="filters-actions">
        <button className="btn" type="button" onClick={onSearch}>
          Apply Filters
        </button>
        <button className="btn btn-outline" type="button" onClick={onReset}>
          Reset
        </button>
      </div>
    </div>
  );
}
