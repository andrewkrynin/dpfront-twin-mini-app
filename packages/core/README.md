# @dpfront/core

Core package for API, authentication, and configuration in the dpfront project.

## Features

- **API Client**: A flexible and type-safe API client for making HTTP requests
- **Authentication**: Services and utilities for user authentication
- **Web3 Configuration**: Configuration for web3 technologies
- **Utilities**: Common utility functions

## Installation

This package is part of the dpfront monorepo and is available as a workspace package.

```bash
pnpm add @dpfront/core@workspace:*
```

## Usage

### API Client

```typescript
import { ApiClient } from '@dpfront/core/api';

const apiClient = new ApiClient({
  baseURL: 'https://api.example.com',
  timeout: 5000,
});

// Make a GET request
const data = await apiClient.get('/users');

// Make a POST request
const response = await apiClient.post('/users', { name: 'John Doe' });
```

### Authentication

```typescript
import { ApiClient } from '@dpfront/core/api';
import { AuthService } from '@dpfront/core/auth';

const apiClient = new ApiClient({
  baseURL: 'https://api.example.com',
});

const authService = new AuthService(apiClient);

// Login
const { user, tokens } = await authService.login({
  email: 'user@example.com',
  password: 'password123',
});

// Check if user is authenticated
const isAuthenticated = authService.isAuthenticated();

// Logout
await authService.logout();
```

### Web3 Configuration

```typescript
import { getWeb3Config, getDefaultNetwork } from '@dpfront/core/config';

// Get web3 configuration based on environment
const web3Config = getWeb3Config();

// Get default network
const defaultNetwork = getDefaultNetwork(web3Config);
```

### Utilities

```typescript
import { getStorageItem, setStorageItem } from '@dpfront/core/utils';

// Store data
setStorageItem('user', { id: '123', name: 'John Doe' });

// Retrieve data
const user = getStorageItem('user');
```