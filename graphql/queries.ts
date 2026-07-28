import { gql } from "@apollo/client";

export const GET_PRODUCTS = gql`
  query GET_PRODUCTS {
    products {
      id
      title
      price
      category
      stock
    }
  }
`;