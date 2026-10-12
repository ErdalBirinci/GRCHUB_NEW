import React from "react";
import { HashRouter, Navigate, Route, Routes, useLocation } from "react-router-dom";
import { StoreProvider, useStore } from "./store/StoreContext";
import { ErrorBoundary } from "./components/ErrorBoundary";
import { AppShell } from "./components/AppShell";

/* ------------------------------------------------------------
   Route-level code splitting — every view ships as its own chunk
   so the first paint only pulls the shell + landing.
   ------------------------------------------------------------ */

const lazyNamed = (
  loader: () => Promise<Record<string, React.ComponentType>>,
  name: string,
): React.LazyExoticComponent<React.ComponentType> =>
  React.lazy(async () => {
    const mod = await loader();
    const Comp = mod[name];
    if (!Comp) throw new Error(`Route component "${name}" not found`);
    return { default: Comp };
  });

const Landing = lazyNamed(() => import("./views/Landing"), "Landing");
const Login = lazyNamed(() => import("./views/Auth"), "Login");
const Signup = lazyNamed(() => import("./views/Auth"), "Signup");
const Checkout = lazyNamed(() => import("./views/Auth"), "Checkout");
const Verify = lazyNamed(() => import("./views/Verify"), "Verify");
const NotFound = lazyNamed(() => import("./views/NotFound"), "NotFound");
const Home = lazyNamed(() => import("./views/Home"), "Home");
const Learn = lazyNamed(() => import("./views/Learn"), "Learn");
const Lesson = lazyNamed(() => import("./views/Learn"), "Lesson");
const Practice = lazyNamed(() => import("./views/Practice"), "Practice");
const QuizRunner = lazyNamed(() => import("./views/Practice"), "QuizRunner");
const Lab = lazyNamed(() => import("./views/Lab"), "Lab");
const Game = lazyNamed(() => import("./views/Games"), "Game");
const Library = lazyNamed(() => import("./views/Library"), "Library");
const Badges = lazyNamed(() => import("./views/Badges"), "Badges");
const Certificates = lazyNamed(() => import("./views/Certificates"), "Certificates");
const Leaderboard = lazyNamed(() => import("./views/Leaderboard"), "Leaderboard");
const Profile = lazyNamed(() => import("./views/Profile"), "Profile");
const Placement = lazyNamed(() => import("./views/Placement"), "Placement");
const Review = lazyNamed(() => import("./views/Review"), "Review");
const AdminShell = lazyNamed(() => import("./admin/AdminShell"), "AdminShell");
const AdminOverview = lazyNamed(() => import("./admin/Overview"), "AdminOverview");
const AdminUsers = lazyNamed(() => import("./admin/Users"), "AdminUsers");
const AdminSubscriptions = lazyNamed(() => import("./admin/Billing"), "AdminSubscriptions");
const AdminContent = lazyNamed(() => import("./admin/Content"), "AdminContent");
const AdminCertificates = lazyNamed(() => import("./admin/Manage"), "AdminCertificates");
const AdminGamification = lazyNamed(() => import("./admin/Manage"), "AdminGamification");
const AdminAnnouncements = lazyNamed(() => import("./admin/Manage"), "AdminAnnouncements");
const AdminSettings = lazyNamed(() => import("./admin/Manage"), "AdminSettings");

/* ------------------------------------------------------------
   Guards
   ------------------------------------------------------------ */

/** Learner routes: require sign-in; paid routes require an active plan. */
const RequireLearner: React.FC<{ children: React.ReactNode; paid?: boolean }> = ({
  children,
  paid = true,
}) => {
  const { user } = useStore();
  const loc = useLocation();

  if (!user) return <Navigate to="/login" replace state={{ from: loc.pathname }} />;
  if (user.role === "admin") return <>{children}</>;
  if (paid && user.plan !== "monthly" && user.status !== "active" && user.status !== "trial")
    return <Navigate to="/checkout" replace />;
  return <>{children}</>;
};

const RequireAdmin: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { user } = useStore();
  const loc = useLocation();
  if (!user) return <Navigate to="/login" replace state={{ from: loc.pathname }} />;
  if (user.role !== "admin") return <Navigate to="/app" replace />;
  return <>{children}</>;
};

const ScrollToTop: React.FC = () => {
  const { pathname } = useLocation();
  React.useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
  }, [pathname]);
  return null;
};

/** Branded spinner shown while a route chunk loads. */
const RouteFallback: React.FC = () => (
  <div
    className="min-h-[60vh] grid place-items-center bg-canvas"
    role="status"
    aria-label="Loading"
  >
    <div className="flex flex-col items-center gap-3">
      <span className="size-9 rounded-full border-[3px] border-navy-100 border-t-flame-500 animate-spin" />
      <p className="text-[13px] font-semibold text-ink-mute">Loading…</p>
    </div>
  </div>
);

/* ------------------------------------------------------------
   Routes
   ------------------------------------------------------------ */

const AppRoutes: React.FC = () => (
  <>
    <ScrollToTop />
    <React.Suspense fallback={<RouteFallback />}>
      <Routes>
        {/* public */}
        <Route path="/" element={<Landing />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/verify/:certNo?" element={<Verify />} />
        <Route
          path="/checkout"
          element={
            <RequireLearner paid={false}>
              <Checkout />
            </RequireLearner>
          }
        />

        {/* learner app */}
        <Route
          path="/app"
          element={
            <RequireLearner>
              <AppShell />
            </RequireLearner>
          }
        >
          <Route index element={<Home />} />
          <Route path="learn" element={<Learn />} />
          <Route path="learn/:id" element={<Lesson />} />
          <Route path="practice" element={<Practice />} />
          <Route path="practice/quiz/:id" element={<QuizRunner />} />
          <Route path="practice/lab/:id" element={<Lab />} />
          <Route path="practice/game/:id" element={<Game />} />
          <Route path="library" element={<Library />} />
          <Route path="badges" element={<Badges />} />
          <Route path="certificates" element={<Certificates />} />
          <Route path="leaderboard" element={<Leaderboard />} />
          <Route path="profile" element={<Profile />} />
          <Route path="placement" element={<Placement />} />
          <Route path="review" element={<Review />} />
        </Route>

        {/* admin console */}
        <Route
          path="/admin"
          element={
            <RequireAdmin>
              <AdminShell />
            </RequireAdmin>
          }
        >
          <Route index element={<AdminOverview />} />
          <Route path="users" element={<AdminUsers />} />
          <Route path="subscriptions" element={<AdminSubscriptions />} />
          <Route path="content" element={<AdminContent />} />
          <Route path="certificates" element={<AdminCertificates />} />
          <Route path="gamification" element={<AdminGamification />} />
          <Route path="announcements" element={<AdminAnnouncements />} />
          <Route path="settings" element={<AdminSettings />} />
        </Route>

        <Route path="*" element={<NotFound />} />
      </Routes>
    </React.Suspense>
  </>
);

export const App: React.FC = () => (
  <StoreProvider>
    <HashRouter>
      <ErrorBoundary>
        <AppRoutes />
      </ErrorBoundary>
    </HashRouter>
  </StoreProvider>
);
