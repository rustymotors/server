import { expect } from 'chai';
import { describe, it } from 'vitest';
import { LoginInfoMessage } from './LoginInfoMessage.js';

describe('LoginInfoMessage', () => {
  it('should create a new instance', () => {
    const message = new LoginInfoMessage();
    expect(message).to.be.instanceOf(LoginInfoMessage);
  });
});