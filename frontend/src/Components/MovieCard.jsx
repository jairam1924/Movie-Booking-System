
function MovieCard({movie}) {
    return (
        <div className='card shadow-md h-100'>
            <div className="card-body">
                <h5 className="card-title">{movie.title}</h5>
                <p className="card-text"><strong>Language:</strong>{movie.language}</p>
                <p className="card-text"><strong>Genre:</strong>{movie.genre}</p>
                <p className="card-text"><strong>Duration:</strong>{movie.duration}</p>
            </div>
            
        </div>
    );
}

export default MovieCard;