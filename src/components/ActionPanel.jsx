import React, { useState } from 'react';

export default function ActionPanel({ currentStage, bankStatus, onAction }) {
  const [followupRemark, setFollowupRemark] = useState('');
  const [bounceRemark, setBounceRemark] = useState('');
  const [newDueDate, setNewDueDate] = useState('');
  const [presentingDate, setPresentingDate] = useState('');
  const [clearanceDate, setClearanceDate] = useState('');
  const [confirmPending, setConfirmPending] = useState(false);
  const [error, setError] = useState('');

  const canMarkReceived = currentStage === 'Collected from Dealer';
  const canAddFollowup = ['Received at MDO', 'At Calling Level'].includes(currentStage);
  const canConfirmPending = currentStage === 'At Calling Level';
  const canSetPresenting = currentStage === 'Pending for Deposit';
  const canMarkBounced = currentStage === 'At Bank';
  const canSetClearance = currentStage === 'At Bank' && bankStatus !== 'Bounced/Rejected';

  const handleAction = async (actionType, payload = {}) => {
    try {
      setError('');
      await onAction(actionType, payload);
      setFollowupRemark('');
      setBounceRemark('');
      setNewDueDate('');
      setPresentingDate('');
      setClearanceDate('');
      setConfirmPending(false);
    } catch (err) {
      setError(err.message || 'Action failed');
    }
  };

  return (
    <div className="action-panel">
      {error ? <div className="error">{error}</div> : null}
      <div className="action-group">
        <button
          className="btn"
          type="button"
          disabled={!canMarkReceived}
          onClick={() => handleAction('MARK_RECEIVED_MDO')}
        >
          Mark Received at MDO
        </button>
      </div>

      <div className="action-group">
        <label>
          Follow-up Remark
          <input
            type="text"
            value={followupRemark}
            onChange={(event) => setFollowupRemark(event.target.value)}
            placeholder="Optional remark"
          />
        </label>
        <label>
          New Due Date (optional)
          <input type="date" value={newDueDate} onChange={(event) => setNewDueDate(event.target.value)} />
        </label>
        <button
          className="btn"
          type="button"
          disabled={!canAddFollowup}
          onClick={() =>
            handleAction('ADD_CALL_FOLLOWUP', { remark: followupRemark, newDueDate })
          }
        >
          Add Calling Follow-up
        </button>
      </div>

      <div className="action-group">
        <label className="checkbox">
          <input
            type="checkbox"
            checked={confirmPending}
            onChange={(event) => setConfirmPending(event.target.checked)}
          />
          Confirm due date set and ready for deposit
        </label>
        <button
          className="btn"
          type="button"
          disabled={!canConfirmPending || !confirmPending}
          onClick={() => handleAction('CONFIRM_PENDING_DEPOSIT')}
        >
          Confirm Pending for Deposit
        </button>
      </div>

      <div className="action-group">
        <label>
          Presenting Date
          <input
            type="date"
            value={presentingDate}
            onChange={(event) => setPresentingDate(event.target.value)}
          />
        </label>
        <button
          className="btn"
          type="button"
          disabled={!canSetPresenting || !presentingDate}
          onClick={() => handleAction('SET_PRESENTING_DATE', { presentingDate })}
        >
          Set Presenting Date
        </button>
      </div>

      <div className="action-group">
        <label>
          Bounced Remark
          <input
            type="text"
            value={bounceRemark}
            onChange={(event) => setBounceRemark(event.target.value)}
            placeholder="Mandatory remark"
          />
        </label>
        <button
          className="btn btn-danger"
          type="button"
          disabled={!canMarkBounced || !bounceRemark}
          onClick={() => handleAction('MARK_BOUNCED', { remark: bounceRemark })}
        >
          Mark Bounced / Rejected
        </button>
      </div>

      <div className="action-group">
        <label>
          Clearance Date
          <input
            type="date"
            value={clearanceDate}
            onChange={(event) => setClearanceDate(event.target.value)}
          />
        </label>
        <button
          className="btn"
          type="button"
          disabled={!canSetClearance || !clearanceDate}
          onClick={() => handleAction('SET_CLEARANCE_DATE', { clearanceDate })}
        >
          Set Clearance Date
        </button>
      </div>
    </div>
  );
}
