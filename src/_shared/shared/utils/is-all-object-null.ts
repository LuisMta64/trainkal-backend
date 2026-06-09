export const isAllNullOrUndefined = (obj: any) =>
  Object.values(obj).every(v => v === null || v === undefined || v == '');