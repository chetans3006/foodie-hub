import { useEffect } from "react";

const usePageTitle = (title) => {
  useEffect(() => {
    document.title = title ? `${title} | Foodie Hub` : "Foodie Hub";
  }, [title]);
};

export default usePageTitle;
