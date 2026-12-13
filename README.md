# Full-Stack Product Management App using GraphQL

A full-stack web application built with **Node.js**, **Express**, **GraphQL**, and **React** for **CED-329: Advanced Web Engineering (Lab #14)**. The application implements a GraphQL API for managing products and integrates it with a styled React frontend.

---

## Features
- **GraphQL Schema & Resolvers:**
  - `Product` type with `id`, `name`, and `price` fields.
  - `products` query to fetch all available products.
  - `addProduct` mutation to add a new product to the list.
- **GraphiQL Playground:** Built-in interactive IDE at `/graphql` for testing queries and mutations.
- **React Frontend:** Clean card-based UI using `graphql-request` to fetch and add products dynamically.

---

## Project Structure
```text
graphql-product-app/
├── graphql-lab-backend/
│   ├── index.js
│   └── package.json
├── graphql-lab-frontend/
│   ├── src/
│   │   ├── App.js
│   │   └── App.css
│   └── package.json
├── .gitignore
└── README.md
```

---

## How to Run the Application

### 1. Start the GraphQL Backend
Open a terminal, navigate to the backend directory, install dependencies, and start the server:
```bash
cd graphql-lab-backend
npm install
node index.js
```
The GraphQL server and GraphiQL interface will run at: **`http://localhost:5000/graphql`**

### 2. Start the React Frontend
Open a second terminal, navigate to the frontend directory, install dependencies, and start the app:
```bash
cd graphql-lab-frontend
npm install
npm start
```
The frontend application will open at: **`http://localhost:3000`**

---

## Sample GraphQL Operations

**Fetch All Products (Query):**
```graphql
{
  products {
    id
    name
    price
  }
}
```

**Add a New Product (Mutation):**
```graphql
mutation {
  addProduct(name: "Mechanical Keyboard", price: 8500) {
    id
    name
    price
  }
}
```
