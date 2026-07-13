/**
 * LovinaBeauty — Form Validation Utilities
 * Validates checkout fields with trilingual error messages.
 */

/**
 * Algerian phone number patterns:
 *   - Mobile: 05XXXXXXXX, 06XXXXXXXX, 07XXXXXXXX
 *   - Landline: 0XXXXXXXXX (various area codes)
 *   - With/without country code: +213 or 00213
 */
const PHONE_REGEX = /^(?:(?:\+213|00213|0)([5-7])(\d{8}))$/;
const PHONE_REGEX_LOOSE = /^(?:(?:\+213|00213|0)\d{9})$/;
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/**
 * Error messages (trilingual)
 */
const ERRORS = {
  required: {
    fr: 'Ce champ est obligatoire',
    ar: 'هذا الحقل مطلوب',
    en: 'This field is required',
  },
  nameTooShort: {
    fr: 'Le nom doit contenir au moins 3 caractères',
    ar: 'يجب أن يحتوي الاسم على 3 أحرف على الأقل',
    en: 'Name must be at least 3 characters',
  },
  nameTooLong: {
    fr: 'Le nom ne doit pas dépasser 50 caractères',
    ar: 'يجب ألا يتجاوز الاسم 50 حرفاً',
    en: 'Name must not exceed 50 characters',
  },
  nameInvalid: {
    fr: 'Le nom ne doit contenir que des lettres et des espaces',
    ar: 'يجب أن يحتوي الاسم على أحرف ومسافات فقط',
    en: 'Name must contain only letters and spaces',
  },
  phoneInvalid: {
    fr: 'Numéro de téléphone invalide. Format : 05XXXXXXXX, 06XXXXXXXX ou 07XXXXXXXX',
    ar: 'رقم الهاتف غير صالح. الصيغة: 05XXXXXXXX أو 06XXXXXXXX أو 07XXXXXXXX',
    en: 'Invalid phone number. Format: 05XXXXXXXX, 06XXXXXXXX or 07XXXXXXXX',
  },
  addressTooShort: {
    fr: 'L\'adresse doit contenir au moins 10 caractères',
    ar: 'يجب أن يحتوي العنوان على 10 أحرف على الأقل',
    en: 'Address must be at least 10 characters',
  },
  addressTooLong: {
    fr: 'L\'adresse ne doit pas dépasser 200 caractères',
    ar: 'يجب ألا يتجاوز العنوان 200 حرف',
    en: 'Address must not exceed 200 characters',
  },
  wilayaRequired: {
    fr: 'Veuillez sélectionner une wilaya',
    ar: 'يرجى اختيار ولاية',
    en: 'Please select a wilaya',
  },
  emailInvalid: {
    fr: 'Adresse e-mail invalide',
    ar: 'عنوان البريد الإلكتروني غير صالح',
    en: 'Invalid email address',
  },
  deliveryTypeRequired: {
    fr: 'Veuillez choisir un type de livraison',
    ar: 'يرجى اختيار نوع التوصيل',
    en: 'Please select a delivery type',
  },
};

/**
 * Normalise a phone number by stripping spaces, dashes, dots and parens
 */
export const normalizePhone = (phone) =>
  phone.replace(/[\s\-\.\(\)]/g, '');

/**
 * Validate a full name (first + last)
 * @param {string} name
 * @param {string} lang
 * @returns {{ valid: boolean, error?: string }}
 */
export const validateName = (name, lang = 'fr') => {
  if (!name || name.trim().length === 0) {
    return { valid: false, error: ERRORS.required[lang] };
  }

  const trimmed = name.trim();

  if (trimmed.length < 3) {
    return { valid: false, error: ERRORS.nameTooShort[lang] };
  }

  if (trimmed.length > 50) {
    return { valid: false, error: ERRORS.nameTooLong[lang] };
  }

  // Allow Latin letters, Arabic characters, spaces, hyphens, and apostrophes
  const namePattern = /^[\p{L}\s\-']+$/u;
  if (!namePattern.test(trimmed)) {
    return { valid: false, error: ERRORS.nameInvalid[lang] };
  }

  return { valid: true };
};

/**
 * Validate an Algerian phone number
 * @param {string} phone
 * @param {string} lang
 * @returns {{ valid: boolean, error?: string }}
 */
export const validatePhone = (phone, lang = 'fr') => {
  if (!phone || phone.trim().length === 0) {
    return { valid: false, error: ERRORS.required[lang] };
  }

  const normalised = normalizePhone(phone.trim());

  if (!PHONE_REGEX.test(normalised) && !PHONE_REGEX_LOOSE.test(normalised)) {
    return { valid: false, error: ERRORS.phoneInvalid[lang] };
  }

  return { valid: true };
};

/**
 * Validate a delivery address
 * @param {string} address
 * @param {string} lang
 * @returns {{ valid: boolean, error?: string }}
 */
export const validateAddress = (address, lang = 'fr') => {
  if (!address || address.trim().length === 0) {
    return { valid: false, error: ERRORS.required[lang] };
  }

  const trimmed = address.trim();

  if (trimmed.length < 10) {
    return { valid: false, error: ERRORS.addressTooShort[lang] };
  }

  if (trimmed.length > 200) {
    return { valid: false, error: ERRORS.addressTooLong[lang] };
  }

  return { valid: true };
};

/**
 * Validate wilaya selection
 * @param {string} wilayaCode
 * @param {string} lang
 * @returns {{ valid: boolean, error?: string }}
 */
export const validateWilaya = (wilayaCode, lang = 'fr') => {
  if (!wilayaCode || wilayaCode.trim().length === 0) {
    return { valid: false, error: ERRORS.wilayaRequired[lang] };
  }

  // Code must be 01 – 58
  const code = parseInt(wilayaCode, 10);
  if (isNaN(code) || code < 1 || code > 58) {
    return { valid: false, error: ERRORS.wilayaRequired[lang] };
  }

  return { valid: true };
};

/**
 * Validate an email address (optional field)
 * @param {string} email
 * @param {string} lang
 * @returns {{ valid: boolean, error?: string }}
 */
export const validateEmail = (email, lang = 'fr') => {
  // Email is optional — empty is valid
  if (!email || email.trim().length === 0) {
    return { valid: true };
  }

  if (!EMAIL_REGEX.test(email.trim())) {
    return { valid: false, error: ERRORS.emailInvalid[lang] };
  }

  return { valid: true };
};

/**
 * Validate delivery type selection
 * @param {string} deliveryType
 * @param {string} lang
 * @returns {{ valid: boolean, error?: string }}
 */
export const validateDeliveryType = (deliveryType, lang = 'fr') => {
  if (!deliveryType) {
    return { valid: false, error: ERRORS.deliveryTypeRequired[lang] };
  }

  if (!['stopDesk', 'home'].includes(deliveryType)) {
    return { valid: false, error: ERRORS.deliveryTypeRequired[lang] };
  }

  return { valid: true };
};

/**
 * Validate an entire checkout form at once
 * @param {Object} formData
 * @param {string} lang
 * @returns {{ valid: boolean, errors: Object }}
 */
export const validateCheckoutForm = (formData, lang = 'fr') => {
  const errors = {};

  const nameResult = validateName(formData.fullName, lang);
  if (!nameResult.valid) errors.fullName = nameResult.error;

  const phoneResult = validatePhone(formData.phone, lang);
  if (!phoneResult.valid) errors.phone = phoneResult.error;

  const addressResult = validateAddress(formData.address, lang);
  if (!addressResult.valid) errors.address = addressResult.error;

  const wilayaResult = validateWilaya(formData.wilayaCode, lang);
  if (!wilayaResult.valid) errors.wilayaCode = wilayaResult.error;

  const deliveryResult = validateDeliveryType(formData.deliveryType, lang);
  if (!deliveryResult.valid) errors.deliveryType = deliveryResult.error;

  if (formData.email) {
    const emailResult = validateEmail(formData.email, lang);
    if (!emailResult.valid) errors.email = emailResult.error;
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
};
