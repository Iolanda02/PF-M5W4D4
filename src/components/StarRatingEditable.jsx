import { useState } from 'react';
import { StarFill } from 'react-bootstrap-icons';

function StarRatingEditable ({ rating, onRatingChange }) {
  const [hover, setHover] = useState(0);

  return (
    <div>
      {[...Array(5)].map((_, index) => {
        const ratingValue = index + 1;

        return (
          <label key={ratingValue}>
            <input
              type="radio"
              name="rating"
              style={{ display: 'none' }}
              value={ratingValue}
              onClick={() => onRatingChange(ratingValue)}
            />
            <StarFill
              size={30}
              style={{cursor: 'pointer', transition: 'color 200ms'}}
              color={ratingValue <= (hover || rating) ? '#ffc107' : '#e4e5e9'}
              onMouseEnter={() => setHover(ratingValue)}
              onMouseLeave={() => setHover(0)}
            />
          </label>
        );
      })}
    </div>
  );
};

export default StarRatingEditable;