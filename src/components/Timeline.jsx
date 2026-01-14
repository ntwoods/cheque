import React from 'react';

function renderPayload(payload) {
  if (!payload) return null;
  const lines = [];
  if (payload.remark) lines.push(`Remark: ${payload.remark}`);
  if (payload.newDueDate) lines.push(`New Due Date: ${payload.newDueDate}`);
  if (payload.presentingDate) lines.push(`Presenting Date: ${payload.presentingDate}`);
  if (payload.clearanceDate) lines.push(`Clearance Date: ${payload.clearanceDate}`);
  return lines.length ? <div className="timeline-payload">{lines.join(' | ')}</div> : null;
}

export default function Timeline({ events, summary }) {
  if (!events.length) {
    return <div className="empty">No events logged.</div>;
  }

  return (
    <div className="timeline">
      {events.map((event) => (
        <div key={event.eventId} className="timeline-item">
          <div className="timeline-dot" />
          <div className="timeline-content">
            <div className="timeline-title">
              {event.actionType}
              <span className="timeline-stage">{event.toStage}</span>
            </div>
            <div className="timeline-meta">{event.eventAt}</div>
            {renderPayload(event.payload)}
          </div>
        </div>
      ))}
      {summary?.currentStage ? (
        <div className="timeline-current">
          Current Stage: <strong>{summary.currentStage}</strong>
        </div>
      ) : null}
    </div>
  );
}
