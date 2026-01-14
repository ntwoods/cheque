import React, { useMemo, useState } from 'react';
import Header from '../components/Header.jsx';
import { api } from '../api/client.js';
import { useAuth } from '../auth/googleAuth.js';
import { normalizeChequeNo } from '../utils/cheque.js';
import { runOcr } from '../utils/ocr.js';

const INITIAL_STATE = {
  companyName: '',
  chequeDate: '',
  firmName: '',
  city: '',
  chequeNo: '',
  bankName: '',
  chequeAmount: '',
  dueDateUser: '',
};

function fileToBase64(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      const result = reader.result || '';
      const parts = String(result).split(',');
      resolve(parts.length > 1 ? parts[1] : parts[0]);
    };
    reader.onerror = () => reject(new Error('Unable to read file'));
    reader.readAsDataURL(file);
  });
}

export default function Entry() {
  const { auth } = useAuth();
  const [form, setForm] = useState(INITIAL_STATE);
  const [imageFile, setImageFile] = useState(null);
  const [ocrProgress, setOcrProgress] = useState(0);
  const [ocrText, setOcrText] = useState('');
  const [ocrDueDate, setOcrDueDate] = useState('');
  const [useOcrDate, setUseOcrDate] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [loading, setLoading] = useState(false);

  const paddedChequeNo = useMemo(() => {
    const result = normalizeChequeNo(form.chequeNo);
    return result.valid ? result.padded : '';
  }, [form.chequeNo]);

  const updateField = (field, value) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  const handleImageChange = async (event) => {
    const file = event.target.files?.[0];
    if (!file) return;

    setImageFile(file);
    setOcrProgress(0);
    setOcrText('');
    setOcrDueDate('');
    setUseOcrDate(false);
    setError('');

    try {
      const result = await runOcr(file, setOcrProgress);
      setOcrText(result.text || '');
      setOcrDueDate(result.dueDate || '');
    } catch (err) {
      setError('OCR failed. You can still submit manually.');
    }
  };

  const validateForm = () => {
    if (!form.companyName) return 'Company name is required';
    if (!form.chequeDate) return 'Cheque date is required';
    if (!form.firmName) return 'Firm name is required';
    if (!form.city) return 'City is required';
    const chequeNoResult = normalizeChequeNo(form.chequeNo);
    if (!chequeNoResult.valid) return chequeNoResult.error;
    if (!form.bankName) return 'Bank name is required';
    if (!form.chequeAmount || Number(form.chequeAmount) <= 0) return 'Cheque amount is required';
    if (!form.dueDateUser) return 'Due date is required';
    if (!imageFile) return 'Cheque image is required';
    return '';
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    const validationError = validateForm();
    if (validationError) {
      setError(validationError);
      return;
    }

    try {
      setLoading(true);
      setError('');
      setSuccess('');

      const base64 = await fileToBase64(imageFile);
      const payload = {
        CompanyName: form.companyName,
        ChequeDate: form.chequeDate,
        FirmName: form.firmName,
        City: form.city,
        ChequeNo: form.chequeNo,
        BankName: form.bankName,
        ChequeAmount: Number(form.chequeAmount),
        DueDate_User: form.dueDateUser,
        DueDate_OCR: useOcrDate ? ocrDueDate : '',
        OCR_RawText: ocrText,
        imageBase64: base64,
        imageMimeType: imageFile.type || 'image/jpeg',
      };

      await api.createCheque(payload, auth.idToken);
      setSuccess('Cheque entry created successfully.');
      setForm(INITIAL_STATE);
      setImageFile(null);
      setOcrProgress(0);
      setOcrText('');
      setOcrDueDate('');
      setUseOcrDate(false);
    } catch (err) {
      setError(err.message || 'Failed to create cheque');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="page">
      <Header />
      <div className="page-body">
        <div className="card form-card">
          <h2>New Cheque Entry</h2>
          <p className="subtle">All fields are required except OCR due date.</p>
          {error ? <div className="error">{error}</div> : null}
          {success ? <div className="success">{success}</div> : null}
          <form onSubmit={handleSubmit} className="form-grid">
            <label>
              Company Name
              <select
                value={form.companyName}
                onChange={(event) => updateField('companyName', event.target.value)}
                required
              >
                <option value="">Select company</option>
                <option value="NT Woods">NT Woods</option>
                <option value="Nextree">Nextree</option>
              </select>
            </label>
            <label>
              Cheque Date
              <input
                type="date"
                value={form.chequeDate}
                onChange={(event) => updateField('chequeDate', event.target.value)}
                required
              />
            </label>
            <label>
              Firm Name
              <input
                type="text"
                value={form.firmName}
                onChange={(event) => updateField('firmName', event.target.value)}
                required
              />
            </label>
            <label>
              City
              <input
                type="text"
                value={form.city}
                onChange={(event) => updateField('city', event.target.value)}
                required
              />
            </label>
            <label>
              Cheque No
              <input
                type="text"
                inputMode="numeric"
                value={form.chequeNo}
                onChange={(event) =>
                  updateField('chequeNo', event.target.value.replace(/\D/g, '').slice(0, 6))
                }
                maxLength={6}
                required
              />
              <span className="hint">Padded preview: {paddedChequeNo || '------'}</span>
            </label>
            <label>
              Bank Name
              <input
                type="text"
                value={form.bankName}
                onChange={(event) => updateField('bankName', event.target.value)}
                required
              />
            </label>
            <label>
              Cheque Amount
              <input
                type="number"
                min="1"
                value={form.chequeAmount}
                onChange={(event) => updateField('chequeAmount', event.target.value)}
                required
              />
            </label>
            <label>
              Due Date (User)
              <input
                type="date"
                value={form.dueDateUser}
                onChange={(event) => updateField('dueDateUser', event.target.value)}
                required
              />
            </label>
            <label>
              Collected By
              <input type="text" value={auth?.user?.name || ''} readOnly />
            </label>
            <label className="full-width">
              Cheque Image
              <input type="file" accept="image/*" onChange={handleImageChange} required />
            </label>

            <div className="ocr-card full-width">
              <div className="ocr-header">
                <h3>OCR Extraction</h3>
                {ocrProgress > 0 && ocrProgress < 100 ? (
                  <span>{ocrProgress}%</span>
                ) : null}
              </div>
              <div className="ocr-body">
                {ocrProgress > 0 && ocrProgress < 100 ? (
                  <div className="progress-bar">
                    <div className="progress-fill" style={{ width: `${ocrProgress}%` }} />
                  </div>
                ) : null}
                <div className="ocr-result">
                  <div>
                    OCR Due Date: <strong>{ocrDueDate || 'Not detected'}</strong>
                  </div>
                  <div className="ocr-actions">
                    <button
                      className="btn btn-outline"
                      type="button"
                      onClick={() => setUseOcrDate(true)}
                      disabled={!ocrDueDate}
                    >
                      Use detected
                    </button>
                    <button
                      className="btn btn-outline"
                      type="button"
                      onClick={() => setUseOcrDate(false)}
                    >
                      Keep blank
                    </button>
                  </div>
                  <div className="hint">OCR can fail; you can submit without it.</div>
                </div>
              </div>
            </div>
            <div className="form-actions full-width">
              <button className="btn" type="submit" disabled={loading}>
                {loading ? 'Saving...' : 'Create Cheque Entry'}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
