export const validateSingleKey = (body) => {
  const keys = Object.keys(body);
  if (keys.length !== 1) {
    throw new Error("Only one key allowed");
  }
  return keys[0];
};
