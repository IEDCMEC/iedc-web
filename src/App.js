import React from "react";
import { BrowserRouter as Router, Switch, Route, useLocation } from "react-router-dom";
import Landing from "./Pages/Landing";
import NotFound from "./Pages/NotFound";
import PastEventsPage from "./components/Events/PastEventsPage";
import TeamPage from "./Pages/Team/TeamPage";
import CaseStudy from "./Pages/CaseStudy/CaseStudy";
import Projects from "./Pages/Projects/Projects";
import Navbar from "./components/Navbar";
import Catalyst from "./Pages/Catalyst/Catalyst";
import ScrollToTop from "./utils/ScrollToTop";
import Leaderboard from "./Pages/Leaderboard/Leaderboard";
import PreIncubation from "./Pages/PreIncubation/preIncubation";

const AppContent = () => {
    const location = useLocation();
    const isHomePage = location.pathname === "/";

    return (
        <div className={isHomePage ? "App" : "App page-gradient-bg"}>
            <ScrollToTop />
            <Navbar />
            <Switch>
                <Route exact path="/" component={Landing} />
                <Route path="/team" component={TeamPage} />
                <Route path="/case-study" component={CaseStudy} />
                <Route path="/projects" component={Projects} />
                <Route path="/catalyst" component={Catalyst} />
                <Route path="/leaderboard" component={Leaderboard} />
                <Route path="/PreIncubation" component={PreIncubation} />
                <Route path="/events" component={PastEventsPage} />
                <Route path="/past-events" component={PastEventsPage} />
            </Switch>
        </div>
    );
};
const SiteRoute = ({ component: Page, ...props }) => (
    <Route
        {...props}
        render={routeProps => (
            <>
                <Navbar />
                <Page {...routeProps} />
            </>
        )}
    />
);

const App = () => {
    return (
        <Router>
            <AppContent />
            <div className="App">
                <ScrollToTop />
                <Switch>
                    <SiteRoute exact path="/" component={Landing} />
                    <SiteRoute path="/team" component={TeamPage} />
                    <SiteRoute path="/case-study" component={CaseStudy} />
                    <SiteRoute path="/projects" component={Projects} />
                    <SiteRoute path="/catalyst" component={Catalyst} />
                    <SiteRoute path="/leaderboard" component={Leaderboard} />
                    <SiteRoute path="/PreIncubation" component={PreIncubation} />
                    <SiteRoute path="/events" component={PastEventsPage} />
                    <SiteRoute path="/past-events" component={PastEventsPage} />
                    <Route component={NotFound} />
                </Switch>
            </div>
        </Router>
    );
};

export default App;
