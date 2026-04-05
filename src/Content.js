import React from "react"
import ItemsList from "./ItemsList";
const Content=({ items, handleCheck, handleDelete })=>{
    
        return (
            <div className="App-content">
                <div className="content-card">
                    {(items.length) ? (
                        <ItemsList 
                            items={items} 
                            handleCheck={handleCheck} 
                            handleDelete={handleDelete} 
                        />
                    ) : (
                        <p style={{ color: "red" }}>Your List is Empty</p>
                    )}
                </div>
            </div>
        )
    }
export default Content
//The Content component is a functional component that takes in three props: items, handleCheck, and handleDelete. 
// It renders the main content of the application. If there are items in the list, it renders the ItemsList component, passing down the items and the two handler functions as props. 
// If there are no items, it displays a message indicating that the list is empty.