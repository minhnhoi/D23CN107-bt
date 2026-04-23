export const formatGender = (isMale) => (isMale ? 'Male' : 'Female');

export const normalizeText = (value) => (value ?? '').toString().trim();

export const formatDate = (dateString) => {
  if (!dateString) {
    return '';
  }

  return dateString;
};
