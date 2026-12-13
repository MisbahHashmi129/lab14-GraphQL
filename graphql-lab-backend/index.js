// Importing Express framework
const express = require('express');
// Importing express-graphql middleware that connects GraphQL with Express
const { graphqlHTTP } = require('express-graphql');
// Importing buildSchema function to define GraphQL schema
const { buildSchema } = require('graphql');
// Importing CORS middleware to allow requests from different origins
const cors = require('cors');
// Creating an Express application
const app = express();
// Using the CORS middleware
app.use(cors());
// ------------ Sample Data (Fake Database) --------------
let products = [
  { id: 1, name: 'Laptop', price: 120000 },
  { id: 2, name: 'Wireless Mouse', price: 2500 }
];
// ------------ GraphQL Schema Definition --------------
const schema = buildSchema(`
  # Defining the structure of the Product type
  type Product {
    id: Int
    name: String
    price: Float
  }
  # Defining the Query type: for fetching all products
  type Query {
    products: [Product]
  }
  # Defining the Mutation type: for adding a new product
  type Mutation {
    addProduct(name: String, price: Float): Product
  }
`);
// ------------ Resolvers (Business Logic) --------------
const root = {
  // Resolver for the 'products' query: returns the list of products
  products: () => products,
  // Resolver for the 'addProduct' mutation: adds a new product and returns it
  addProduct: ({ name, price }) => {
    const newProduct = {
      id: products.length + 1,
      name,
      price
    };
    products.push(newProduct);
    return newProduct;
  },
};
// ------------ Setting up the GraphQL Server --------------
app.use('/graphql', graphqlHTTP({
  schema: schema,
  rootValue: root,
  graphiql: true
}));
// ------------ Starting the Express Server --------------
app.listen(5000, () => console.log('GraphQL API running on http://localhost:5000/graphql'));