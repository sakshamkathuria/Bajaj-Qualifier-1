export const successResponse = (data) => ({
  is_success: true,
  official_email: process.env.EMAIL,
  data
});

export const errorResponse = (message) => ({
  is_success: false,
  error: message
});
