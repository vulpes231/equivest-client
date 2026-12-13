import React, { useEffect, useCallback } from "react";
import Navbar from "../pages/Landing/Navbar";
import Footer from "../pages/Landing/Footer";
import { Navigate, useLocation } from "react-router-dom";
import { createSelector } from "reselect";
import { useDispatch, useSelector } from "react-redux";
import { changeLayoutMode } from "../features/layouts/thunk";
import { useProfile } from "../hooks/userHooks";
import { validateSession } from "../constants";

const selectLayoutState = (state) => state.Layout;

const selectLayoutProperties = createSelector(
  [selectLayoutState],
  (layout) => ({
    layoutModeType: layout.layoutModeType,
  }),
);

const PublicLayout = ({ children }) => {
  const location = useLocation();
  const dispatch = useDispatch();

  // All hooks must execute on every render
  const { loading, token } = useProfile();

  const { layoutModeType } = useSelector(selectLayoutProperties);

  const onChangeLayoutMode = useCallback(
    (value) => {
      dispatch(changeLayoutMode(value));
    },
    [dispatch],
  );

  useEffect(() => {
    window.dispatchEvent(new Event("resize"));
  }, [layoutModeType]);

  // Conditional returns AFTER all hooks
  if (loading) return null;

  const hasValidSession = !!token && validateSession();

  if (hasValidSession) {
    return <Navigate to="/dashboard" replace />;
  }

  const showAuth = ["/verifyemail", "/login", "/register", "/forgot-password"];

  return (
    <>
      {!showAuth.includes(location.pathname) && (
        <Navbar darkMode={layoutModeType} setDarkMode={onChangeLayoutMode} />
      )}

      <main>{children}</main>

      <Footer />
    </>
  );
};

export default PublicLayout;
