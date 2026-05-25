import { useState } from "react";
import StudentLogin from "./StudentLogin";
import StudentDetails from "./StudentDetails";

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  return (
    <div>
      {isLoggedIn ? (
        <StudentDetails />
      ) : (
        <StudentLogin setIsLoggedIn={setIsLoggedIn} />
      )}
    </div>
  );
}

export default App;