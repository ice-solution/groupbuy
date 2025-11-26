import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isRegister, setIsRegister] = useState(false);
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const url = isRegister
        ? 'http://localhost:5001/api/users/register'
        : 'http://localhost:5001/api/users/login';

      const res = await axios.post(url, { email, password, name: email.split('@')[0] });
      const { token, ...userData } = res.data;
      login(userData, token);
      alert('登入成功');
      navigate('/');
    } catch (err) {
      alert('登入/註冊失敗: ' + (err.response?.data?.message || err.message));
    }
    setLoading(false);
  };

  return (
    <div className="max-w-md mx-auto bg-white rounded-lg shadow-md p-8">
      <h1 className="text-2xl font-bold mb-4 text-center">
        {isRegister ? '註冊新帳號' : '會員登入'}
      </h1>

      <form onSubmit={handleSubmit} className="space-y-4">
        <input
          type="email"
          placeholder="Email"
          required
          className="w-full border p-2 rounded"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <input
          type="password"
          placeholder="Password"
          required
          className="w-full border p-2 rounded"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <button
          type="submit"
          disabled={loading}
          className="w-full bg-primary text-white py-2 rounded hover:bg-indigo-700 disabled:opacity-60"
        >
          {loading ? '處理中…' : isRegister ? '註冊並登入' : '登入'}
        </button>
      </form>

      <button
        className="mt-4 text-sm text-primary hover:underline w-full text-center"
        onClick={() => setIsRegister(!isRegister)}
      >
        {isRegister ? '已經有帳號？切換到登入' : '沒有帳號？點此註冊'}
      </button>
    </div>
  );
};

export default Login;


