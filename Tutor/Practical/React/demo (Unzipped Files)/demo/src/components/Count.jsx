import React from 'react'
import { useState } from 'react'
const Count = () => {
    console.log("fn");
    const [search, setSearch] = useState("");
    const [count, setCount] = useState(0)

    function handleSeach(e) {
        console.log(e.target.value);
        setSearch(e.target.value)
    }
    return (
        <div>
            {console.log("ui")}
            <h1>{count}</h1>
            <button onClick={() => setCount(count + 1)}>+</button>
            <form action="">
                <input type="search" value={search} name="" id="" onChange={handleSeach} />
                {/* <label for="browser">Choose your browser from the list:</label> */}
                <input list="browsers" name="browser" id="browser" />

                <datalist id="browsers">
                    <option value="Edge" />
                    <option value="Firefox" />
                    <option value="Chrome" />
                    <option value="Opera" />
                    <option value="Safari" />
                </datalist>

            </form>
        </div>
    )
}

export default Count



