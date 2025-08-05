import kind from "@enact/core/kind";
import Panels from "@enact/sandstone/Panels";
import ThemeDecorator from "@enact/sandstone/ThemeDecorator";

import MainPanel from "../views/MainPanel";
import {
  BrowserRouter as Router,
  Route,
  Switch,
  useHistory,
} from "react-router-dom";
import css from "./App.module.less";
import DetailView from "../views/DetailView";

const App = kind({
  name: "App",

  styles: {
    css,
    className: "app",
  },

  render: () => (
    <Router>
      <Switch>
        <Route path="/" exact component={MainPanel} />
        <Route path="/details" component={DetailView} />
      </Switch>
    </Router>
  ),
});

export default ThemeDecorator(App);
