/**
 * Test data for Sauce Demo application
 * Contains credentials and test data used across tests
 */

export interface UserCredentials {
  username: string;
  password: string;
  description?: string;
}

export interface Product {
  name: string;
  price: string;
  description?: string;
}

export interface CheckoutInfo {
  firstName: string;
  lastName: string;
  postalCode: string;
}

export const TEST_USERS: Record<string, UserCredentials> = {
  standard: {
    username: 'standard_user',
    password: 'secret_sauce',
    description: 'Standard user with full access'
  },
  lockedOut: {
    username: 'locked_out_user',
    password: 'secret_sauce',
    description: 'Locked out user account'
  },
  problem: {
    username: 'problem_user',
    password: 'secret_sauce',
    description: 'User with problem behavior'
  },
  performanceGlitch: {
    username: 'performance_glitch_user',
    password: 'secret_sauce',
    description: 'User experiencing performance issues'
  }
};

export const INVALID_CREDENTIALS: Record<string, UserCredentials> = {
  invalidUsername: {
    username: 'invalid_user',
    password: 'secret_sauce'
  },
  invalidPassword: {
    username: 'standard_user',
    password: 'wrong_password'
  },
  emptyCredentials: {
    username: '',
    password: ''
  }
};

export const PRODUCTS: Record<string, Product> = {
  backpack: {
    name: 'Sauce Labs Backpack',
    price: '$29.99',
    description: 'carry.allTheThings() with the sleek, streamlined Sly Pack that melds uncompromising style with unequaled laptop and tablet protection.'
  },
  bikeLight: {
    name: 'Sauce Labs Bike Light',
    price: '$9.99'
  },
  boltTshirt: {
    name: 'Sauce Labs Bolt T-Shirt',
    price: '$15.99'
  }
};

export const CHECKOUT_DATA: Record<string, CheckoutInfo> = {
  valid: {
    firstName: 'John',
    lastName: 'Doe',
    postalCode: '12345'
  },
  empty: {
    firstName: '',
    lastName: '',
    postalCode: ''
  }
};

