import { useEffect } from "react";

function App() {
  useEffect(() => {
    window.location.replace("/liftlog.html");
  }, []);
  return null;
}

export default App;
