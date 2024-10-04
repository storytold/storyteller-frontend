import React, { lazy, Suspense } from "react";
import { Switch, Route } from "react-router-dom";
import ProfileSidePanel from "components/layout/ProfileSidePanel/ProfileSidePanel";
import TopNav from "components/layout/TopNav/TopNav";
import ScrollToTop from "./_common/ScrollToTop";
import { Spinner } from "components/common";

// const Jammy = (componentPath: string) => lazy(() => import("./pages/landing/LandingPage"))

const routes = [
  {
    path: "/",
    PageComponent: lazy(() => import("./pages/landing/LandingPage")),
    stringPath: import("./pages/landing/LandingPage"),
  },
  {
    path: "/about",
    PageComponent: lazy(() => import("./pages/about/about_page/AboutPage")),
    stringPath: import("./pages/about/about_page/AboutPage"),
  },
].map(({ path, stringPath }, key) => {
  const PageComponent = lazy(() => stringPath);
  return (
    <Route {...{ key, path }}>
      <Suspense {...{ fallback: Spinner }}>
        <PageComponent />
      </Suspense>
    </Route>
  );
});

export default function PageContainer() {
  return (
    <>
      <ScrollToTop />
      <div id="wrapper" className="no-padding">
        <TopNav />

        <ProfileSidePanel />
        <Switch>{routes}</Switch>
      </div>
    </>
  );
}
