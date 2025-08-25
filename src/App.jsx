import Header from "./header";
import Food from "./Food";
import Footer from "./Footer";
import Card from "./something/card";
import List from "./something/List";
import Press from "./something/Press";
import ColorPicker from "./something/ColorPicker";

function App() {
    var fruits = [{id:1, name: "Apple", calories: 100 }, {id:2, name: "Banana", calories: 11 }, {id:3, name: "Cherry", calories: 1 }];


    return (
        <>
        <Header />
        <Food />
        <Card title="Welcome to Vite" content="This is a simple card component using Vite." />
        <Card title="Learn React" content="React is a JavaScript library for building user
interfaces." />
        <Card title="Explore Vite" content="Vite is a fast build tool for modern web projects." />
        <List items={fruits} category="Fruits" />
        <Press />
        <ColorPicker />
        <Footer />
        </>
    );
}

export default App;
