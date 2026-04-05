import React from "react";
import LineItem from "./LineItem";
const ItemsList = ({ items, handleCheck, handleDelete }) => {
  return (
    <ul className="items">
        {items.map((item) => (
            <LineItem
                key={item.id}
                item={item}
                handleCheck={handleCheck}
                handleDelete={handleDelete}
            />
        ))}
    </ul>
    );
};

export default ItemsList;
// The ItemsList component is a functional component that takes in three props: items, handleCheck, and handleDelete. 
// It renders a list of items using the map function to iterate over the items array. 
// Each item is displayed with a checkbox, a label, and a delete icon. 
// The checkbox is controlled by the checked property of each item, and the label's text decoration changes based on whether the item is checked or not. 
// The handleCheck function is called when the checkbox is changed or when the label is double-clicked, allowing users to toggle the checked state of an item. 
// The handleDelete function is called when the delete icon is clicked, allowing users to remove an item from the list.
//abstract: The ItemsList component is responsible for rendering the list of items in the to-do list application. 
// It takes in the items array and two handler functions as props, and it displays each item with a checkbox, a label, and a delete icon. 
// The component allows users to toggle the checked state of an item and delete items from the list.