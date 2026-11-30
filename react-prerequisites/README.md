# Student Management System (Fixed)

## Run in VS Code

1. Extract this ZIP.
2. Open the `student-management-system-fixed` folder in VS Code.
3. Open Terminal and run:

   ```bash
   npm install
   npm run dev
   ```

4. Open the localhost URL printed by Vite.

## Important
Run the commands from the folder containing `package.json`. Do not open `src/App.jsx` directly in the browser.

## Included assignment requirements
- `App.jsx` is the parent component and stores multiple students with `useState`.
- `StudentCard.jsx` is a reusable child component receiving name, age and course through props.
- The form uses controlled inputs with `value` and `onChange`.
- `onSubmit` uses `event.preventDefault()` and adds a student without refreshing the page.
- The course dropdown includes Java, React and Python.
