export function validateStudent(formData: {
  name: string;
  roll_no: string;
  class: string;
  email: string;
  phone: string;
  address: string;
}) {
  const errors: Record<string, string> = {};

  if (!formData.name.trim()) {
    errors.name = "enter name";
  } else if (formData.name.trim().length < 2) {
    errors.name = "Name must be at least 2 characters long";
  }

  if (!formData.roll_no.trim()) {
    errors.roll_no = "Roll number is required";
  }

  if (!formData.class.trim()) {
    errors.class = "Class is required";
  }

  if (formData.email.trim()) {
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(formData.email.trim())) {
      errors.email = "Please enter a valid email address (e.g., name@example.com)";
    }
  }

  if (formData.phone.trim()) {
    const phonePattern = /^[0-9+\-\s]{7,15}$/;
    if (!phonePattern.test(formData.phone.trim())) {
      errors.phone = "Please enter a valid phone number (7-15 digits)";
    }
  }

  return errors;
}