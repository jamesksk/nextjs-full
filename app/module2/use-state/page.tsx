'use client';

import { useState } from "react";

export default function UseState() {
    const [count, setCount] = useState(0);

    const increment = () => {
        setCount(count + 1);
    }

    const reset = () => {
        setCount(0);
    }

    return(
        <>
            <h1>UseState count = {count}</h1>
            <button onClick={increment}>Increment</button><br />
            <button onClick={reset}>Reset</button>
        </>
    );
}