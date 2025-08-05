function StarRatingReadOnly({ rate }) {
    return (
        <span style={{ color: '#ffc107' }}>
        {[...Array(5)].map((_, index) => {
            const starValue = index + 1;
            return (
            <span key={starValue}>
                {starValue <= rate ? '★' : '☆'}
            </span>
            );
        })}
        </span>
    );
};

export default StarRatingReadOnly;