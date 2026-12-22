// Validation schemas for client forms
// Using TypeScript types instead of Zod since zod is not installed

export interface ClientFormData {
  name: string;
  email: string;
  company: string;
  phone: string;
  address: string;
}

export const clientValidationRules = {
  name: { required: true, maxLength: 255 },
  email: { required: false, maxLength: 255, pattern: /^[^\s@]+@[^\s@]+\.[^\s@]+$/ },
  company: { required: false, maxLength: 255 },
  phone: { required: false, maxLength: 255 },
  address: { required: false },
};

export function validateClientForm(data: ClientFormData): Record<string, string> {
  const errors: Record<string, string> = {};

  if (!data.name || data.name.trim() === '') {
    errors.name = 'Name is required';
  } else if (data.name.length > 255) {
    errors.name = 'Name must be less than 255 characters';
  }

  if (data.email && data.email.length > 255) {
    errors.email = 'Email must be less than 255 characters';
  } else if (data.email && !clientValidationRules.email.pattern.test(data.email)) {
    errors.email = 'Invalid email address';
  }

  if (data.company && data.company.length > 255) {
    errors.company = 'Company must be less than 255 characters';
  }

  if (data.phone && data.phone.length > 255) {
    errors.phone = 'Phone must be less than 255 characters';
  }

  return errors;
}