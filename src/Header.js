import React from "react";

const Header= ({ title }) => {
    return (
        <header className="App-header">
            <h1>{title}</h1>
        </header>
    );
}
Header.defaultProps={
    title:"List App Using React"
}
export default Header;
