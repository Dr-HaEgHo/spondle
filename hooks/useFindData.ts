import { useMemo } from "react";

type DataItem = Record<string, any>;

export const useFindData = (
  data: DataItem[],
  key: any,
  value: any
) => {
  const result = useMemo(() => {
    return data.find((item) => item[key] === value);
  }, [data, key, value]);

  return result;
};

// USAGE OF THE HOOK
// const item = useFindData(sampleData, "id", "women");
