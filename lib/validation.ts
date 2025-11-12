export interface FormErrors {
  [key: string]: string;
}

export function validateContactForm(formData: {
  name: string;
  email: string;
  phone?: string;
  message: string;
}): FormErrors {
  const errors: FormErrors = {};

  // Name validation
  if (!formData.name.trim()) {
    errors.name = "El nombre es requerido";
  } else if (formData.name.trim().length < 2) {
    errors.name = "El nombre debe tener al menos 2 caracteres";
  }

  // Email validation
  if (!formData.email.trim()) {
    errors.email = "El email es requerido";
  } else {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email)) {
      errors.email = "Por favor ingrese un email válido";
    }
  }

  // Message validation
  if (!formData.message.trim()) {
    errors.message = "El mensaje es requerido";
  } else if (formData.message.trim().length < 10) {
    errors.message = "El mensaje debe tener al menos 10 caracteres";
  }

  return errors;
}

