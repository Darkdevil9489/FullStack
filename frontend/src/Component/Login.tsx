import { useState, useCallback,useEffect } from 'react';
import Logo from '../assets/logo.png'
import { Link, useNavigate } from 'react-router-dom';
import { useSession } from '../Custom/useSession';
import LoadingSpinner from '../Custom/LoadingSpinner';

export default function Login() {

const [username, setUsername] = useState('');
const [password, setPassword] = useState(''); 
const [rememberMe, setRememberMe] = useState(false);
const [error, setError] = useState('');
const [isLoading, setIsLoading] = useState(false);
const { login, isAuthenticated } = useSession();
const navigate = useNavigate();

   useEffect(() => {
    if (isAuthenticated) {
      console.log('Redirecting to dashboard...');
      navigate('/dashboard');
    }
  }, [isAuthenticated, navigate]);

  const handleSubmit = useCallback(async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError('');

    try {
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      if (username === 'admin' && password === '123') {
        console.log('Authentication successful');
        const dummyToken = 'dummy-auth-token';
        login(dummyToken);
        if (rememberMe) {
          localStorage.setItem('rememberMe', 'true');
        }
      } else {
        setError('Invalid username or password');
      }
    } catch (err) {
      setError('An error occurred during login');
    } finally {
      setIsLoading(false);
    }
  }, [username, password, rememberMe, login]);
  
  return (
    <div className="flex items-center justify-center h-screen bg-white-100">
      <div className="bg-gray-200 p-5 rounded-lg shadow-md w-96">
        <img src={Logo} alt="Logo" className="w-20 mx-auto" />
        <h2 className="text-2xl font-medium mb-3 text-center">ThinnkAI</h2>

        {error && (
          <div className="mb-4 p-2 bg-red-100 text-red-700 rounded text-sm">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit}>
          <div className="mb-4">
            <input
              type="username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              className="w-full px-3 py-2 bg-white border border-gray-300 rounded focus:outline-none focus:ring-1 focus:ring-blue-300"
              placeholder="User name"
            />
          </div>
          <div className="mb-4">
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-3 py-2 border bg-white border-gray-300 rounded focus:outline-none focus:ring-1 focus:ring-blue-300"
              placeholder="password"
            />
          </div>
          <div className='flex item-center justify-between mb-2'>
            <div className='flex items-center'>
              <input type="checkbox" id="remember" checked={rememberMe} onChange={(e) => setRememberMe(e.target.checked)}  className="mr-2" />
              <label htmlFor="remember" className="text-sm">Remember me</label>
            </div>
            <Link to="/forgot-password" className="cursor-pointer text-sm text-blue-500 hover:underline">Forgot password?</Link>
          </div>
          <button
            type="submit"
            disabled={isLoading}
            className="w-full bg-black cursor-pointer text-white py-2 rounded hover:bg-black-500 transition duration-200"
          >
                {isLoading ? <LoadingSpinner size="small" /> : 'Login'}
          </button>
          <div className="text-center mt-4">
            <a href="#" className="text-xs cursor-pointer text-blue-500 hover:underline">TERMS OF SERVICE</a> | <a href="#" className="text-xs text-blue-500 hover:underline">PRIVACY POLICY</a>
          </div>
          <div className="text-center">
            <a href="#" className="text-xs cursor-pointer text-center text-blue-500 hover:underline">CONTACT</a>
          </div>
        </form>
      </div>
    </div>
  );
}