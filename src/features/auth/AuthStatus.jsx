import { useSelector } from 'react-redux';
import LoginForm from '../../components/LoginForm';
import Home from '../../components/Home';

export default function AuthStatus() {
  const isAuthenticated = useSelector((state) => state.auth.isAuthenticated);

  return (
    <div>
      {isAuthenticated ? <Home /> : <LoginForm />}
    </div>
  );
}
