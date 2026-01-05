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
