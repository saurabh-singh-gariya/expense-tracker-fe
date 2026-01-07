export const validateEmail = (email: string) => {
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return re.test(email);
};

//password must be 8 characters long
//password must have one small and one uppercase
//must have number
//must have 1 special character
export const validatePassword = (password: string): boolean => {
  const specialCharacterRegex = /[!@#$%^&*(),.?":{}|<>]/;
  const hasUppercase = /[A-Z]/.test(password);
  const hasLowercase = /[a-z]/.test(password);
  const hasNumber = /\d/.test(password);
  const hasOneSpecialCharacter =
    (password.match(specialCharacterRegex) || []).length >= 1;

  return (
    password.length >= 8 &&
    hasUppercase &&
    hasLowercase &&
    hasNumber &&
    hasOneSpecialCharacter
  );
};

// Format currency in Indian Rupees
export const formatCurrency = (amount: number): string => {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(amount);
};

// Format date in Indian locale
export const formatDate = (dateString: string): string => {
  const date = new Date(dateString);
  return date.toLocaleDateString('en-IN', { 
    day: 'numeric', 
    month: 'short', 
    year: 'numeric' 
  });
};