import { useEffect } from "react";
import { useLocation } from "react-router-dom";

/** Each new page opens at the top, like turning a page */
const ScrollToTop = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
};

export default ScrollToTop;
