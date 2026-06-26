
function BookCard({book}) {
    return (
        <div className="card shadow-md h-100">
           <div className="card-body">
            <h3 className="card-title">{book.bookingId}</h3>
            <p className="card-text"><strong>Movie:</strong>{book.movie}</p>
            <p className="card-text"><strong>Theater:</strong>{book.theater}</p>
            <p className="card-text"><strong>Tickets:</strong>{book.tickets}</p>
            </div> 
        </div>
    );
}

export default BookCard;