import { gql } from '@apollo/client';

export const GET_CURRENT_USER = gql`
  query GetUser($id: String!) {
    getUser(id: $id) {
      id
      name
      email
      role
      createdAt
      updatedAt
    }
  }
`;

export const UPDATE_USER = gql`
  mutation UpdateUser($id: String!, $data: UpdateUserInput!) {
    updateUser(id: $id, data: $data) {
      id
      name
      email
      role
      createdAt
      updatedAt
    }
  }
`;
