import React from "react";
import { FaTrashAlt } from "react-icons/fa";

const LineItem = ({ item, handleCheck, handleDelete }) => {
  return (
    <li key={item.id} className="item">
                <div className="left">
                    <input
                        type="checkbox"
                        checked={item.checked}
                        onChange={() => handleCheck(item.id)}
                    />
                    <label onDoubleClick={() => handleCheck(item.id)} className="item-label" style={{ textDecoration: item.checked ? "line-through" : "none" }}>
                        {item.item}
                    </label>
                    <FaTrashAlt 
                        className="delete-icon"
                        role="button"
                        tabIndex="0"
                        onClick={() => handleDelete(item.id)}
                        aria-label={`Delete ${item.item}`}
                    />
                </div>
    </li>
  )
};

export default LineItem;
