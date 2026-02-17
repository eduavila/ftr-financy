import { gql } from "@apollo/client";

// Query para listar todas as categorias
export const GET_CATEGORIES = gql`
  query GetCategories {
    categories {
      id
      title
      color
      transactionCount
      createdAt
      updatedAt
    }
  }
`;

// Query para obter uma categoria específica
export const GET_CATEGORY = gql`
  query GetCategory($id: ID!) {
    category(id: $id) {
      id
      title
      color
      transactionCount
      createdAt
      updatedAt
    }
  }
`;

// Mutation para criar uma nova categoria
export const CREATE_CATEGORY = gql`
  mutation CreateCategory($data: CreateCategoryInput!) {
    createCategory(data: $data) {
      id
      title
      description
      icon
      color
      userId
      transactionCount
      createdAt
      updatedAt
    }
  }
`;

// Mutation para atualizar uma categoria
export const UPDATE_CATEGORY = gql`
  mutation UpdateCategory($data: CreateCategoryInput!, $updateCategoryId: String!) {
    updateCategory(data: $data, id: $updateCategoryId) {
      id
      title
      description
      icon
      color
      userId
      transactionCount
      createdAt
      updatedAt
    }
  }
`;

// Mutation para deletar uma categoria
export const DELETE_CATEGORY = gql`
  mutation DeleteCategory($deleteCategoryId: String!) {
    deleteCategory(id: $deleteCategoryId)
  }
`;

// Query para obter estatísticas das categorias
export const LIST_CATEGORIES = gql`
  query ListCategories {
    listCategories {
      id
      title
      description
      icon
      color
      userId
      user {
        id
        name
        email
        role
        createdAt
        updatedAt
      }
      transactionCount
      totalIncomeRegisters
      categoryBalance
      createdAt
      updatedAt
    }
    listCategoriesSummary {
      categoryCount
      transactionCount
      mostUsedCategory {
        id
        title
      }
    }
  }
`;
