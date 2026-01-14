import React, { useEffect, useState } from 'react';
import { buildImageUrl } from '../api/client.js';

export default function ImagePreview({ fileId, idToken }) {
  const [imageUrl, setImageUrl] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    if (!fileId || !idToken) {
      setImageUrl('');
      return;
    }

    const url = buildImageUrl(fileId, idToken);
    setImageUrl(url);
  }, [fileId, idToken]);

  if (!fileId) {
    return <div className="empty">No image available.</div>;
  }

  if (error) {
    return <div className="error">{error}</div>;
  }

  return (
    <div className="image-preview">
      <img src={imageUrl} alt="Cheque" onError={() => setError('Unable to load image')} />
    </div>
  );
}
