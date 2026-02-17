import { gql } from "@apollo/client";

// Query para listar todas as transações (com filtros de tipo, categoria, busca e período)
export const GET_TRANSACTIONS = gql`
  query GetTransactions($filter: TransactionFilter, $page: Int, $perPage: Int) {
    transactions: listTransactions(filter: $filter, page: $page, perPage: $perPage) {
      transactions {
        id
        description
        amount
        type
        date
        category {
          id
          title
          color
          icon
        }
        createdAt
        updatedAt
      }
      totalCount
    }
  }
`;


// Query para obter uma transação específica
export const GET_TRANSACTION = gql`
  query GetTransaction($id: ID!) {
    transaction(id: $id) {
      id
      title
      amount
      type
      date
      category {
        id
        title
        color
      }
      createdAt
      updatedAt
    }
  }
`;

// Mutation para criar uma nova transação
export const CREATE_TRANSACTION = gql`
  mutation CreateTransaction($data: CreateTransactionInput!) {
    createTransaction(data: $data) {
      id
      amount
      date
      description
      title
      categoryId
      type
      userId
      createdAt
      updatedAt
    }
  }
`;

// Mutation para atualizar uma transação
export const UPDATE_TRANSACTION = gql`
  mutation UpdateTransaction($updateTransactionId: String!, $data: UpdateTransactionInput!) {
    updateTransaction(id: $updateTransactionId, data: $data) {
      id
      amount
      date
      description
      title
      categoryId
      type
      userId
      createdAt
      updatedAt
    }
  }
`;

// Mutation para deletar uma transação
export const DELETE_TRANSACTION = gql`
  mutation DeleteTransaction($deleteTransactionId: String!) {
    deleteTransaction(id: $deleteTransactionId)
  }
`;

// Query para obter o resumo financeiro
export const GET_FINANCIAL_SUMMARY = gql`
  query GetFinancialSummary {
    financialSummary {
      totalBalance
      monthlyIncome
      monthlyExpenses
    }
  }
`;
