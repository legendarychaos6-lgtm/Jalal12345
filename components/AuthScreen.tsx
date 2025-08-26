import React, { useState } from 'react';
import { User } from '../types';
import { GithubIcon, GoogleIcon, LockIcon, MailIcon, SpinnerIcon, UserIcon } from './icons/Icons';

interface AuthScreenProps {
  onLoginSuccess: (user: User) => void;
}

const AuthScreen: React.FC<AuthScreenProps> = ({ onLoginSuccess }) => {
  const [isLoginView, setIsLoginView] = useState(true);
  const [apiError, setApiError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  
  const [errors, setErrors] = useState({
    name: '',
    email: '',
    password: '',
  });

  const resetForm = () => {
    setName('');
    setEmail('');
    setPassword('');
    setApiError(null);
    setErrors({ name: '', email: '', password: '' });
  };
  
  const handleToggleView = () => {
    setIsLoginView(!isLoginView);
    resetForm();
  };
  
  const handleSSOLogin = (provider: string) => {
    setIsLoading(true);
    setApiError(null);
    console.log(`Simulating ${provider} SSO login...`);
    setTimeout(() => {
      onLoginSuccess({ id: 'sso-user', name: `${provider} User`, email: `user@${provider.toLowerCase()}.com` });
      setIsLoading(false);
    }, 1500);
  };

  const validate = (): boolean => {
    const newErrors = { name: '', email: '', password: '' };
    let isValid = true;

    if (!isLoginView) {
      if (!name.trim()) {
        newErrors.name = 'Full name is required.';
        isValid = false;
      }
    }

    if (!email.trim()) {
      newErrors.email = 'Email is required.';
      isValid = false;
    } else if (!/^\S+@\S+\.\S+$/.test(email)) {
      newErrors.email = 'Please enter a valid email address.';
      isValid = false;
    }
    
    if (!password) {
      newErrors.password = 'Password is required.';
      isValid = false;
    } else if (password.length < 8) {
      newErrors.password = 'Password must be at least 8 characters long.';
      isValid = false;
    }
    
    setErrors(newErrors);
    return isValid;
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setApiError(null);

    if (!validate()) {
      return;
    }
    
    setIsLoading(true);
    
    // Simulate API call
    setTimeout(() => {
      if (isLoginView) {
        // Mock Login Logic
        if (email === 'user@example.com' && password === 'password') {
          onLoginSuccess({ id: '1', name: 'Demo User', email: 'user@example.com' });
        } else {
          setApiError('Invalid credentials. (Hint: user@example.com / password)');
        }
      } else {
        // Mock Registration Logic - assuming success if validation passes
        console.log('Simulating registration and login...');
        onLoginSuccess({ id: '2', name, email });
      }
      setIsLoading(false);
    }, 2000);
  };
  
  const handleInputChange = (setter: React.Dispatch<React.SetStateAction<string>>, field: keyof typeof errors) => (e: React.ChangeEvent<HTMLInputElement>) => {
      setter(e.target.value);
      if (apiError) setApiError(null);
      if (errors[field]) {
        setErrors(prev => ({...prev, [field]: ''}));
      }
  };
  
  const getInputClasses = (fieldError: string) => {
    const baseClasses = "w-full pl-10 pr-3 py-3 bg-gray-700 border rounded-lg text-white transition";
    if (fieldError) {
      return `${baseClasses} border-red-500 focus:ring-red-500 focus:border-red-500`;
    }
    return `${baseClasses} border-gray-600 focus:ring-blue-500 focus:border-blue-500`;
  };

  return (
    <div className="w-full max-w-md bg-brand-secondary rounded-2xl shadow-2xl p-8 space-y-8 transform transition-all hover:scale-105 duration-500">
      <div className="text-center">
        <h2 className="text-4xl font-extrabold text-white">
          {isLoginView ? 'Welcome Back' : 'Create Account'}
        </h2>
        <p className="mt-2 text-gray-400">
          {isLoginView ? "Sign in to continue" : "Get started with us today!"}
        </p>
      </div>
      
      <div className="flex justify-center space-x-4">
        <button onClick={() => handleSSOLogin('Google')} className="flex-1 inline-flex items-center justify-center p-3 bg-gray-700 hover:bg-red-600 rounded-lg transition-colors duration-300 disabled:opacity-50" disabled={isLoading}>
          <GoogleIcon />
        </button>
        <button onClick={() => handleSSOLogin('GitHub')} className="flex-1 inline-flex items-center justify-center p-3 bg-gray-700 hover:bg-gray-600 rounded-lg transition-colors duration-300 disabled:opacity-50" disabled={isLoading}>
          <GithubIcon />
        </button>
      </div>

      <div className="flex items-center justify-center space-x-2">
          <span className="h-px w-16 bg-gray-600"></span>
          <span className="text-gray-500 font-normal">OR</span>
          <span className="h-px w-16 bg-gray-600"></span>
      </div>

      <form className="space-y-4" onSubmit={handleSubmit}>
        {!isLoginView && (
          <div>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <UserIcon />
              </div>
              <input id="name" name="name" type="text" value={name} onChange={handleInputChange(setName, 'name')} required={!isLoginView} className={getInputClasses(errors.name)} placeholder="Full Name" aria-invalid={!!errors.name} aria-describedby="name-error" />
            </div>
            {errors.name && <p id="name-error" className="text-red-400 text-xs mt-1 ml-1">{errors.name}</p>}
          </div>
        )}
        <div>
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <MailIcon />
            </div>
            <input id="email" name="email" type="email" autoComplete="email" value={email} onChange={handleInputChange(setEmail, 'email')} required className={getInputClasses(errors.email)} placeholder="Email address" aria-invalid={!!errors.email} aria-describedby="email-error" />
          </div>
          {errors.email && <p id="email-error" className="text-red-400 text-xs mt-1 ml-1">{errors.email}</p>}
        </div>
        <div>
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <LockIcon />
            </div>
            <input id="password" name="password" type="password" autoComplete="current-password" value={password} onChange={handleInputChange(setPassword, 'password')} required className={getInputClasses(errors.password)} placeholder="Password" aria-invalid={!!errors.password} aria-describedby="password-error" />
          </div>
          {errors.password && <p id="password-error" className="text-red-400 text-xs mt-1 ml-1">{errors.password}</p>}
        </div>

        {apiError && <p className="text-red-400 text-sm text-center pt-2">{apiError}</p>}
        
        <div className="pt-2">
          <button type="submit" disabled={isLoading} className="w-full flex justify-center py-3 px-4 border border-transparent rounded-lg shadow-sm text-sm font-medium text-white bg-brand-accent hover:bg-blue-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-colors duration-300 disabled:bg-blue-800 disabled:cursor-not-allowed">
            {isLoading ? <SpinnerIcon /> : (isLoginView ? 'Sign In' : 'Sign Up')}
          </button>
        </div>
      </form>
      <p className="text-center text-sm text-gray-400">
        {isLoginView ? "Don't have an account?" : "Already have an account?"}
        <button onClick={handleToggleView} className="font-medium text-brand-accent hover:text-blue-400 ml-1">
          {isLoginView ? 'Sign Up' : 'Sign In'}
        </button>
      </p>
    </div>
  );
};

export default AuthScreen;