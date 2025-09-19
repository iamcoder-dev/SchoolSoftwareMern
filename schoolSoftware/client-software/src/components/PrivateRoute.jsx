import { Navigate } from 'react-router-dom';

const PrivateRoute = ({ children, admin }) => {
  return admin ? children : <Navigate to="/login" />;
};

export default PrivateRoute;