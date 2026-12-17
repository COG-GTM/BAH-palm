import '@testing-library/jest-dom';
import { TextEncoder, TextDecoder } from 'util';
import { ReadableStream, TransformStream, WritableStream } from 'stream/web';

if (typeof global.TextEncoder === 'undefined') {
  global.TextEncoder = TextEncoder;
}
if (typeof global.TextDecoder === 'undefined') {
  global.TextDecoder = TextDecoder;
}
if (typeof global.ReadableStream === 'undefined') {
  global.ReadableStream = ReadableStream;
}
if (typeof global.TransformStream === 'undefined') {
  global.TransformStream = TransformStream;
}
if (typeof global.WritableStream === 'undefined') {
  global.WritableStream = WritableStream;
}

// Workaround to avoid warnings in the console about element.ref was removed in React 19
// TODO Remove this when Mantine is updated 
// https://github.com/mantinedev/mantine/issues/7028
const originalError = console.error;
console.error = (...args) => {
  if (typeof args[0] === 'string' && args[0].includes('element.ref was removed in React 19')) {
    return;
  }
  originalError(...args);
};

jest.mock('@azure/openai', () => ({
  OpenAIClient: jest.fn(),
}));

jest.mock('@azure/core-auth', () => ({
  AzureKeyCredential: jest.fn(),
}));
