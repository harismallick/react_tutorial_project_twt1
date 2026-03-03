## React Tutorial for Beginners

Following [this](https://www.youtube.com/watch?v=Ma6DRDIedVE&list=PLzMcBGfZo4-nRV61oEu3KfMwWKI571uPT&index=2) 12-part video series to brush up on the fundamentals of React.

### Video 1: Intro and Environment Setup

- How to initialise a React app in VSCode.

### Video 2: Project Directory Structure Walkthrough

#### Public Folder
- The public folder contains the **index.html**.
- This is the main html page for the react application that we develop, and react will inject itself into this page.
- Therefore this index.html page is important.
- This index page contains the following div tag:

```HTML
<div id="root"></div>
```
- This is where react injects itself. Any HTML tags created outside of this main div tag *will not be controlled by the react app*.

- The public folder also contains the manifest.json. This files contains basic metadata and start conditions for the react app.
- The public folder **is not** part of the compiled javascript once we build the react app.

#### src folder
- This is where all the core logic for the app will lie.
- The core js file is index.js. The App.js component is rendered in this file.
- Think of a tree data structure where App.js is the HEAD component.
- Other react components should be created to render under HEAD.
- All js and css should be put in the src folder, so it gets bundled into the final react app.
-  

### Video 3: Components and JSX

- React works be create functional components. Components that are function returning JSX.
- JSX (javascript XML) enables embedding any valid JavaScript expression inside curly braces {} within the markup.
- Browsers cannot read JSX directly; it must be transpiled into standard React.createElement() JavaScript calls.
- All JSX elements must be wrapped in a parent &lt;div&gt;&lt;/div&gt; tag, also denoted by <></>.

#### Rendering variable values

- If you declared a variable in your JS code and want its value to be rendered on the HTML DOM, then add it to the JSX return div inside curly braces.
- This is JSX's templating format for variables.
- JS expression, like conditionals, arrow functions, also need to go inside {} curly braces.

#### Importing behaviour

- When importing components into other components, two different patterns exist:

```js
import Component from "./Component.js"

// This import line can be used if the component function is set to "export default"

import { Component } from "./Component.js"

// This line should be used if the functional component being imported is NOT the default function declared in the component file.
```

### Video 4: Props and Prop types

- These are variables that can be passed into a react component, similar to passing arguments to a function.
- It operates as pass by reference or pass by value, depending on how props are passed to the component:

```js
<Test text="hello" amount={5}/>

function Test(props) {
  let text = props.text;
  let amount = props.amount;
}
// This is pass by reference because an object is being passed to the function
// default prop value logic can be handled by creating a defaultProps object:
Test.defaultProps = {
  amount: 2,
  text: "default"
};

function Test({ text, amount }) {
  // use text and amount directly
}
// In this case, a local copy of the passed-in arguments is created.
// default prop value logic handled within the function or passed in as { text = "", amount = 1 }
```
- **defaultProps and PropTypes do not work anymore as of React 19!**
- Use typescript for type hinting data types.
- 

### Video 5: useState and Prop Drilling

- useState is the key hook that is used to track the state of an element in the DOM.

```js
const [example, setExample] = useState("default value");
```
- To use this hook, you declare a tuple of the variable name and the function to change the state of that variable.
- Prop drilling - passing the stateful values from a parent react component to the child react component.
- They are passed down like function arguments.

### Video 6: Forms and Events

- the onChange attribute of html tags, like the input tag, allows for the dynamic changing of variable states.
- Prop drilling is sending data from parent components down to child components that will use it.
- Child-to-parent is sending data from child components to parent components, done by using callback functions.
- The callback function is declared in the parent component and passed to a child component as a prop.
- When the state of elements in a child prop are updated and this data needs to be sent back to the parent, the callback function is used.


### Video 7: Displaying data dynamically

- When using a map function to iterate through a list and add items as elements in the DOM, each element tag used MUST have a unique ID as the *key*.
- Otherwise react will throw an error.

### Video 11: useEffect

- Effects let you "synchronize" your component with external systems like APIs, the browser DOM, or timers.
- Can put conditionals on the render to only render one certain elements change in the DOM.
- useEffect hook's outer most function **cannot** be an async function. Why?
```
In React, the useEffect hook expects its callback to return one of two things:

Nothing (undefined).

A cleanup function (often called destroy internally by React).

When you mark the effect callback as async, it automatically returns a Promise. React tries to treat that Promise as a cleanup function. When the component rerenders or unmounts, React tries to "call" that Promise as if it were a function, fails, and throws the destroy is not a function error.
```

- So, if you need an asynchronous task to be performed by the Effect hook, then declare the async function outside the effect or as a helper function inside the Effect.

