export const typeDefs = `#graphql
type Product {
    id: ID!
    title: String!
    price: Float!
    category: String!
    stock: Int!
}

type Query{
    products: [Product]
}

type Mutation{
    addProduct(product: AddProductInput!) : Product
}

input AddProductInput{
    title: String!  
    price: Float!
    category: String!
    stock: Int!
}
` 