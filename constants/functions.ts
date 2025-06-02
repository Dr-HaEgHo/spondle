export const removeIdIfExists = (selectedInputs: string[], id: string): string[] => {
  return selectedInputs.includes(id)
    ? selectedInputs.filter(item => item !== id)
    : selectedInputs;
};

export const addIdIfExists = (selectedInputs: string[], id: string): string[] => {
  let newArr: any[];
  selectedInputs.includes(id)
    ? newArr = [...selectedInputs, id]
    : newArr = selectedInputs;

  return newArr;
};

export function replaceAndWithAmpersand(str: string) {
  return str.replace(/\band\b/gi, '&');
}