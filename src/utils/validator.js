export const validateChatMessage = (body) => {
  if (!body.message || typeof body.message !== 'string') {
    throw new Error('Invalid message format');
  }
  return true;
};
