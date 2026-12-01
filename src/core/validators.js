export const isRequired = (value) => {
    if (value === null || value === undefined) return false;
    return String(value).trim().length > 0;
};

export const isEmail = (value) => {
    if (!isRequired(value)) return false;
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(value).trim());
};

export const minLength = (value, min) => {
    if (!isRequired(value)) return false;
    return String(value).trim().length >= min;
};

export const maxLength = (value, max) => {
    if (value === null || value === undefined) return true;
    return String(value).trim().length <= max;
};
