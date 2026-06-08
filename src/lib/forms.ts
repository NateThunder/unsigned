export type FormValues = Record<string, FormDataEntryValue | boolean | undefined>;

export function encodeForm(values: FormValues): string {
  const params = new URLSearchParams();
  Object.entries(values).forEach(([key, value]) => {
    if (value === undefined || value === false) return;
    params.append(key, value === true ? "yes" : String(value));
  });
  return params.toString();
}

export function validateRequired(
  values: Record<string, string>,
  requiredFields: string[],
): Record<string, string> {
  return requiredFields.reduce<Record<string, string>>((errors, field) => {
    if (!values[field]?.trim()) {
      errors[field] = "This field is required.";
    }
    return errors;
  }, {});
}
