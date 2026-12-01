import "./App.css";
import { GoogleOAuthProvider } from "@react-oauth/google";

import Main from "./components/Main";
import { GOOGLE_CLIENT_ID } from "./config";

import styles from "./styles/Home.module.css";

function App() {
  return (
    <div className={styles.container}>
      <GoogleOAuthProvider clientId={GOOGLE_CLIENT_ID}>
        <Main />
      </GoogleOAuthProvider>
    </div>
  );
}

export default App;
