function List(props) {
    const items = props.items;
    const category = props.category;

    const itemsList = items.map(item => (
        <li key={item.id}>{item.name}: {item.calories}</li>
    ));


    return (
        <>
            <h2>{category}</h2>
            <ol>{itemsList}</ol>
        </>
    );
}

export default List;