import React, { useState } from 'react';

// Read-only display
export const StarDisplay = ({ rating, size = '1rem' }) => {
  const stars = [1, 2, 3, 4, 5];
  return (
    <span className="star-rating">
      {stars.map((s) => (
        <span key={s} className={`star star-display`} style={{ fontSize: size, color: s <= Math.round(rating) ? 'var(--yellow)' : 'var(--text-muted)' }}>
          ★
        </span>
      ))}
    </span>
  );
};

// Interactive input
const StarRating = ({ value, onChange }) => {
  const [hover, setHover] = useState(0);
  return (
    <span className="star-rating">
      {[1, 2, 3, 4, 5].map((s) => (
        <span
          key={s}
          className={`star ${s <= (hover || value) ? 'active' : ''}`}
          onClick={() => onChange(s)}
          onMouseEnter={() => setHover(s)}
          onMouseLeave={() => setHover(0)}
          style={{ fontSize: '1.5rem' }}
        >
          ★
        </span>
      ))}
    </span>
  );
};

export default StarRating;
