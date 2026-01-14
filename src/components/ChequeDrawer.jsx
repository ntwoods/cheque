import React from 'react';
import Timeline from './Timeline.jsx';
import ImagePreview from './ImagePreview.jsx';
import ActionPanel from './ActionPanel.jsx';

export default function ChequeDrawer({
  open,
  onClose,
  cheque,
  journey,
  role,
  onAction,
  idToken,
}) {
  if (!open || !cheque) return null;

  const events = journey?.events || [];
  const summary = journey?.summary || {};

  return (
    <div className="drawer-backdrop" onClick={onClose} role="presentation">
      <div className="drawer" onClick={(event) => event.stopPropagation()}>
        <div className="drawer-header">
          <div>
            <h2>{cheque.firmName}</h2>
            <p className="subtle">{cheque.chequeId}</p>
          </div>
          <button className="btn btn-outline" type="button" onClick={onClose}>
            Close
          </button>
        </div>
        <div className="drawer-content">
          <div className="drawer-section">
            <h3>Journey Timeline</h3>
            <Timeline events={events} summary={summary} />
          </div>
          <div className="drawer-section">
            <h3>Cheque Image</h3>
            <ImagePreview fileId={cheque.chequeImageFileId} idToken={idToken} />
          </div>
          {role !== 'VIEWER' ? (
            <div className="drawer-section">
              <h3>Actions</h3>
              <ActionPanel
                currentStage={cheque.currentStage}
                bankStatus={cheque.bankStatus}
                onAction={onAction}
              />
            </div>
          ) : null}
        </div>
      </div>
    </div>
  );
}
