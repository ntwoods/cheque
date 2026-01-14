import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Header from '../components/Header.jsx';
import Filters from '../components/Filters.jsx';
import ChequeTable from '../components/ChequeTable.jsx';
import ChequeDrawer from '../components/ChequeDrawer.jsx';
import { api } from '../api/client.js';
import { useAuth } from '../auth/googleAuth.js';

const INITIAL_FILTERS = {
  companyName: '',
  firmName: '',
  chequeNo: '',
  bankName: '',
  stage: '',
};

export default function Dashboard() {
  const { auth } = useAuth();
  const navigate = useNavigate();
  const [filters, setFilters] = useState(INITIAL_FILTERS);
  const [rows, setRows] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [selected, setSelected] = useState(null);
  const [journey, setJourney] = useState(null);

  const loadCheques = async (activeFilters = filters) => {
    try {
      setLoading(true);
      setError('');
      const data = await api.listCheques(activeFilters, auth.idToken);
      setRows(data.rows || []);
    } catch (err) {
      setError(err.message || 'Failed to load cheques');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadCheques();
  }, []);

  const updateFilter = (field, value) => {
    setFilters((prev) => ({ ...prev, [field]: value }));
  };

  const handleSearch = () => {
    loadCheques();
  };

  const handleReset = () => {
    setFilters(INITIAL_FILTERS);
    loadCheques(INITIAL_FILTERS);
  };

  const openCheque = async (row) => {
    setSelected(row);
    try {
      const data = await api.getChequeJourney({ ChequeID: row.chequeId }, auth.idToken);
      setJourney(data);
    } catch (err) {
      setError(err.message || 'Failed to load journey');
    }
  };

  const handleAction = async (actionType, payload) => {
    if (!selected) return;
    await api.addEvent(
      {
        ChequeID: selected.chequeId,
        ActionType: actionType,
        Payload: payload,
      },
      auth.idToken
    );
    await loadCheques();
    const data = await api.getChequeJourney({ ChequeID: selected.chequeId }, auth.idToken);
    setJourney(data);
  };

  const role = auth?.user?.role;

  return (
    <div className="page">
      <Header />
      <div className="page-body">
        <div className="dashboard-header">
          <div>
            <h2>Cheque Dashboard</h2>
            <p className="subtle">Track lifecycle stages and follow-ups.</p>
          </div>
          {role !== 'VIEWER' ? (
            <button className="btn" type="button" onClick={() => navigate('/entry')}>
              New Cheque Entry
            </button>
          ) : null}
        </div>
        <Filters filters={filters} onChange={updateFilter} onSearch={handleSearch} onReset={handleReset} />
        {error ? <div className="error">{error}</div> : null}
        <ChequeTable rows={rows} onRowClick={openCheque} loading={loading} />
      </div>
      <ChequeDrawer
        open={!!selected}
        onClose={() => setSelected(null)}
        cheque={selected}
        journey={journey}
        role={role}
        onAction={handleAction}
        idToken={auth.idToken}
      />
    </div>
  );
}
