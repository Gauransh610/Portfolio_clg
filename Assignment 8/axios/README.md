# Product Management System (React + Axios)

A React practical assignment that demonstrates GET, POST, PUT and DELETE requests using Axios and the JSONPlaceholder API.

## Requirements
- Node.js 18 or newer
- npm

## Run the project

1. Extract the ZIP file.
2. Open the extracted `axios` folder in VS Code.
3. Open the terminal in that folder.
4. Install dependencies:

   ```bash
   npm install
   ```

5. Start the development server:

   ```bash
   npm run dev
   ```

6. Open the local URL printed in the terminal (usually `http://localhost:5173`).

## Assignment requirements covered

- `useState()` stores the products array and status message.
- **Fetch Products** uses `axios.get()` and `response.data`.
- **Add Product** uses `axios.post()` and the spread operator.
- **Update Product** uses `axios.put()` and `map()` to update ID 1.
- **Delete Product** uses `axios.delete()` and `filter()` to remove ID 1.
- All API functions use `async/await` and `try/catch`.
- Products are rendered with `map()` and the unique `product.id` key.

## Important API note

JSONPlaceholder is a testing API. It simulates POST, PUT and DELETE responses but does not permanently save or change server records. The app updates its React state so you can see the result during the current session. Fetching the products again reloads the demo API data.
