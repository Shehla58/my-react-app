// import React from 'react';
// import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
// import Accountant from './components/Accountant';
// import Login from './components/Login';
// import TimeTracking from './components/TimeTracking';
// import Branches from './components/Branches';
// import ClaimDetailsForm from './components/ClaimDetailsForm';
// import ClaimDetails1 from './components/ClaimDetails1';
// import ClaimForm from './components/ClaimForm';
// import Harmain from './components/Harmain';
// import Branch1 from './components/Branch1';
// import Auth from './components/Auth/Auth';
// import Password from './components/Auth/Password';

// const App = () => {
//   return (
//     <Router>
//       <div>

//         <Routes>
//           <Route path="/Accountant" element={<Accountant />} />
//           <Route path="/login" element={<Login />} />
//           <Route path="/time-tracking" element={<TimeTracking />} />
//           <Route path="/branches" element={<Branches />} />
//           <Route path="/claim-details-form" element={<ClaimDetailsForm />} />
//           <Route path="/claimdetails1" element={<ClaimDetails1 />} />

//           <Route path="/claim-form" element={<ClaimForm />} />
//           <Route path="/harmain" element={<Harmain />} />
//           <Route path="/branch1" element={<Branch1 />} />
//           <Route path="/Auth" element={<Auth />} />
//           <Route path="/Password" element={<Password />} />
//         </Routes>
//       </div>
//     </Router>
//   );
// }

// export default App;

import React from 'react';
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import Accountant from './components/Accountant';
import Login from './components/Login';
import TimeTracking from './components/TimeTracking';
import Branches from './components/Branches';
import ClaimDetailsForm from './components/ClaimDetailsForm';
import ClaimDetails1 from './components/ClaimDetails1';
import ClaimForm from './components/ClaimForm';
import Branch from './components/Branch';
import Branch1 from './components/Branch1';
import Auth from './components/Auth/Auth';
import Password from './components/Auth/Password';

const App = () => {
  return (
    <Router>
      <Routes>
        <Route path="/accountant" element={<Accountant />} /> {/* ✅ Lowercase path */}
        <Route path="/login" element={<Login />} />
        <Route path="/time-tracking" element={<TimeTracking />} />
        <Route path="/branches" element={<Branches />} />
        <Route path="/claim-details-form" element={<ClaimDetailsForm />} />
        <Route path="/claimdetails1" element={<ClaimDetails1 />} />
        <Route path="/claim-form" element={<ClaimForm />} />
        <Route path="/branch" element={<Branch />} />
        <Route path="/branch1" element={<Branch1 />} />
        <Route path="/auth" element={<Auth />} />
        <Route path="/password" element={<Password />} />
      </Routes>
    </Router>
  );
}

export default App;
