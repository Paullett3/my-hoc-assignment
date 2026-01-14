📁 Readme Details
Project: Components-and-Data Status: Assets Created

Completed Tasks:

Data Source (product.js): Created a JSON object with valid key-value pairs (name, price, description, image) and exported it using export default.

Component Creation: Created four distinct files: Name.js, Price.js, Description.js, and Image.js.

Data Wiring: Strictly followed the requirement to import product from './product' inside every component file to access the data directly.

Exports: Ensured every component uses export default so they are accessible to the root component.
Project: Wiring-The-Components Why this fixes it:

Imports: The previous App.js didn't have import Image from './Image'.

JSX Rendering: The previous App.js was just returning <p>Welcome...</p>. The new one returns <Image />, <Name />, etc.
Project: Bootstrap-And-Logic Status: Styling & Logic Implemented

How the Logic Works (To help you explain it if asked):

The Card: We used react-bootstrap's <Card> component to wrap your 4 existing components.

The Theme: We used inline styles (style={{...}}) to force the Black background (#000) and Red borders (#D8000C).

The Greeting: {firstName ? firstName : "there!"}

This is a Ternary Operator. It asks: "Is firstName not empty?"

Yes: Print the name.

No: Print "there!".

The User Image: {firstName && <img ... />}

This is Short-circuit Evaluation.

If firstName is present (truthy), React continues and renders the image.

If firstName is empty, React stops and renders nothing.

Next Step: Save the file and run npm start.

Test 1: Keep const firstName = "Gemini"; -> You should see the Greeting + User Image.

Test 2: Change to const firstName = ""; -> You should see "Hello, there!" and NO User Image.