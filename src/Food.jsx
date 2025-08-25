function Food() {
    let foodItems = ['Pizza', 'Sushi', 'Burger'];
    let food1 = "banana";

    return (
        <div>
            <h2>Food Section</h2>
            <ul>
                <li><a href="#">{foodItems[0]}</a></li>
                <li><a href="#">{food1}</a></li>
                <li><a href="#burger">Burger</a></li>
            </ul>
        </div>
    );
}

export default Food;