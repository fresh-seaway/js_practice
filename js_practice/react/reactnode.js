// https://react.dev/learn/conditional-rendering

// Written in JSX
// Components can only return a single JSX tags - to return multiple, you have to wrap in a shared parent like <div> or empty <>
// React components start with a capital letter. 

import React from "react";

function MyButton() {
    return (
        <button>I'm a button</button>
    );
}

export default function MyApp() {
    return (
        <div>
            <h1>Welcome to my app</h1>
            <MyButton />
        </div>
    );
}

// Theme
// In React, you specify a CSS class with `className`. It works the same as the HTML `class` attribute. 
<img className="avatar" />

// Embedding data
// You can "escape" back to javascript by using curly braces. This allows you to input variables from your code in either elements or property. 
return (
    <h1>
        {UserActivation.name}
    </h1>
)

// You can also use more complex expressions within curcly braces, like string concatenation
// style = {{
//           width: user.imageSize,
//           height: user.imageSize
//         }}

// Conditional rendering 
// You can conditionally include JSX through conventional JS "if" statements
let content 
if (isLoggedIn) {
    content = <AdminPanel />;
} else {
    content = <LoginForm />;
}
return (
    <div>
        {content}
    </div>)

// If you want to call it within JSX instead of around it, you can use conditional operators
return (
    <div>
        {isLoggedIn ? (
            <AdminPanel /> 
    ) : ( 
        <LoginForm />
    )}
    </div>
)

// If you don't need "else", you could also use the shorter && syntax
return (
    <div>
        {isLoggedIn && <AdminPanel />}
    </div>
)