import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import './Login.css';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState('student');
  const navigate = useNavigate();
  const { login } = useAuth();

  const demoCredentials = [
    { role: 'admin', email: 'admin@edulearn.com', password: 'admin123', label: 'Admin' },
    { role: 'instructor', email: 'instructor@edulearn.com', password: 'instructor123', label: 'Instructor' },
    { role: 'student', email: 'student@edulearn.com', password: 'student123', label: 'Student' },
    { role: 'content-creator', email: 'creator@edulearn.com', password: 'creator123', label: 'Content Creator' }
  ];

  const handleDemoLogin = (credential) => {
    setEmail(credential.email);
    setPassword(credential.password);
    setRole(credential.role);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (email && password) {
      login(email, password, role);
      
      // Navigate based on role
      switch(role) {
        case 'admin':
          navigate('/admin');
          break;
        case 'instructor':
          navigate('/instructor');
          break;
        case 'student':
          navigate('/student');
          break;
        case 'content-creator':
          navigate('/content-creator');
          break;
        default:
          navigate('/');
      }
    }
  };

  return (
    <div className="login-container">
      <div className="login-background">
        <div className="shape shape1"></div>
        <div className="shape shape2"></div>
        <div className="shape shape3"></div>
      </div>
      
      <div className="login-card">
        <div className="login-header">
          <div className="login-logo">📚</div>
          <h1>Welcome to EduLearn</h1>
          <p>Your comprehensive learning management platform</p>
        </div>

        <form className="login-form" onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="email">Email Address</label>
            <input
              type="email"
              id="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="password">Password</label>
            <input
              type="password"
              id="password"
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="role">Select Your Role</label>
            <select
              id="role"
              value={role}
              onChange={(e) => setRole(e.target.value)}
              className="role-select"
            >
              <option value="student">Student</option>
              <option value="instructor">Instructor</option>
              <option value="admin">Admin</option>
              <option value="content-creator">Content Creator</option>
            </select>
          </div>

          <button type="submit" className="login-btn">
            Sign In
          </button>
        </form>

        <div className="login-footer">
          <p className="demo-title">Quick Demo Login</p>
          <div className="demo-credentials">
            {demoCredentials.map((credential) => (
              <button
                key={credential.role}
                type="button"
                className="demo-btn"
                onClick={() => handleDemoLogin(credential)}
              >
                <span className="demo-role">{credential.label}</span>
                <span className="demo-email">{credential.email}</span>
                <span className="demo-password">{credential.password}</span>
              </button>
            ))}
          </div>
          <p className="demo-note">Click any button above to auto-fill demo credentials</p>
        </div>
      </div>
    </div>
  );
};

export default Login;
