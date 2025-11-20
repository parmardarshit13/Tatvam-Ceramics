import { Navigate, useNavigate } from 'react-router-dom';
import { useLogin } from './LoginContext';
// function Protected({children}){
    
//   const { logout } = useLogin();
//     if (!logout){
//         return <Navigate to='/login'></Navigate>;
//     }
//     return children;
// }

const Protected = ({adminOnly, children}) => {
  const { isLoggedIn, role} = useLogin();
  const navigate = useNavigate();

  if (!isLoggedIn) {
    navigate('/login');
    return null;
  }
  if (adminOnly && role !== 'admin') {
    navigate('/');
    return null;
  }
  return <>{children}</>;
}

export default Protected;