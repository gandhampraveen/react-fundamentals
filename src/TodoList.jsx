import { useState } from "react";

export const TodoList = () => {
    const [items, setItems] = useState([
        {
            id: 1,
            text: "Learn React"
        },
        {
            id: 2,
            text: "Build an app"
        }
    ]);

    console.log("Rendering with items", items);

    const addItem = () => {
        const newItem = {
            id: Date.now(),
            text: "Deploy to production"
        };

        setItems(items.concat(newItem));
    };
const removeItem =(id)=>{
    setItems(items.filter((item)=> item.id !== id))
}
    return (
        <div>
            <ul>
                {items.map((item) => (
                    <li key={item.id}>{item.text}
 <button onClick={()=> removeItem(item.id)}>Delete</button></li>
                ))}
            </ul>

            <button onClick={addItem}>Add item</button>
        </div>
    );
};