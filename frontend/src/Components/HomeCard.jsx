
function HomeCard(props) {
    return (
        <div className="card shadow-md h-500">
            <div className="card-body">
                <h3 className="card-title">{props.title}</h3>
                <h5 className="card-text">{props.number}</h5>
            </div>
        </div>
    );
}

export default HomeCard;