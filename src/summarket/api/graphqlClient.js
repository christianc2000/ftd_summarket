const GRAPHQL_URL = import.meta.env.VITE_GRAPHQL_URL ?? '/graphql';

export async function graphqlRequest(query, variables = {}, accessToken = null) {
  const headers = {
    'Content-Type': 'application/json',
  };

  if (accessToken) {
    headers.Authorization = `Bearer ${accessToken}`;
  }

  const response = await fetch(GRAPHQL_URL, {
    method: 'POST',
    headers,
    body: JSON.stringify({ query, variables }),
  });

  if (response.status === 401) {
    const error = new Error('Sesión expirada o no autorizada');
    error.code = 'UNAUTHORIZED';
    throw error;
  }

  const payload = await response.json();

  if (payload.errors?.length) {
    const message = payload.errors.map((error) => error.message).join('; ');
    const error = new Error(message || 'GraphQL request failed');
    if (payload.errors.some((entry) => /unauthorized|forbidden|jwt/i.test(entry.message))) {
      error.code = 'UNAUTHORIZED';
    }
    throw error;
  }

  return payload.data;
}

export const AUTH_MUTATIONS = {
  login: `
    mutation Login($input: LoginInput!) {
      login(input: $input) {
        accessToken
        refreshToken
        expiresIn
        user { id email displayName permissions }
      }
    }
  `,
  logout: `
    mutation Logout($input: LogoutInput) {
      logout(input: $input)
    }
  `,
  refreshToken: `
    mutation RefreshToken($input: RefreshTokenInput!) {
      refreshToken(input: $input) {
        accessToken
        refreshToken
        expiresIn
        user { id email displayName permissions }
      }
    }
  `,
};

export const AUTH_QUERIES = {
  me: `
    query Me {
      me { id email displayName permissions }
    }
  `,
  myMenus: `
    query MyMenus {
      myMenus {
        id
        code
        name
        routePath
        icon
        menuType
        sortOrder
        children {
          id
          code
          name
          routePath
          icon
          menuType
          sortOrder
          children { id code name routePath icon menuType sortOrder }
        }
      }
    }
  `,
  modules: `
    query Modules {
      modules { id code name description sortOrder }
    }
  `,
  roles: `
    query Roles {
      roles { id code name description systemRole }
    }
  `,
  companies: `
    query Companies {
      companies { id legalName taxId countryCode status }
    }
  `,
  branches: `
    query Branches($companyId: ID) {
      branches(companyId: $companyId) { id companyId name address status }
    }
  `,
};
