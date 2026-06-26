
function TheaterCard({theater}) {
    return (
        <div className='card shadow-md h-100'>
            <div className="card-body">
                <h5 className="card-title">{theater.name}</h5>
                <p className="card-text"><strong>{theater.location}</strong></p>
                <p className="card-text"><strong>{theater.screen}</strong></p>
            </div>
        </div>
    );
}

export default TheaterCard;