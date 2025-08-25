import { useState } from 'react';

function Press() {
    const [count, setCount] = useState(0);
    const [text, setText] = useState("Press me");

    const handleClick = (name) => {
        setCount(count + 1);
        setText(`${name} Pressed ${count + 1} times`);
    }

    return (
        <div>
            <button onClick={() => handleClick('jeryr')}>{text}</button>
            <p>Button has been pressed {count} times.</p>
        </div>
    );
}

export default Press;