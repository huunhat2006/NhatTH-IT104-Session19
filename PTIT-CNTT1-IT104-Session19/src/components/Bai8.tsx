import React, { useReducer, useState } from 'react';
import './bai8.css';

type State = {
  loading: boolean;
  success: boolean;
  error: boolean;
};

type Action =
  | { type: 'LOGIN_START' }
  | { type: 'LOGIN_SUCCESS' }
  | { type: 'LOGIN_ERROR' };

const initialState: State = {
  loading: false,
  success: false,
  error: false,
};

function loginReducer(state: State, action: Action): State {
  switch (action.type) {
    case 'LOGIN_START':
      return { loading: true, success: false, error: false };
    case 'LOGIN_SUCCESS':
      return { loading: false, success: true, error: false };
    case 'LOGIN_ERROR':
      return { loading: false, success: false, error: true };
    default:
      return state;
  }
}

const Bai8 = () => {
  const [state, dispatch] = useReducer(loginReducer, initialState);
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');

  const handleLogin = () => {
    dispatch({ type: 'LOGIN_START' });

    setTimeout(() => {
      if (username === 'hn' && password === '200506') {
        dispatch({ type: 'LOGIN_SUCCESS' });
      } else {
        dispatch({ type: 'LOGIN_ERROR' });
      }
    }, 1500);
  };

  return (
    <div className="login-container">
      <h2>👤 Đăng nhập</h2>

      <label>Tên người dùng</label>
      <input
        type="text"
        placeholder="Nhập tên..."
        value={username}
        onChange={(e) => setUsername(e.target.value)}
      />

      <label>Mật khẩu</label>
      <input
        type="password"
        placeholder="Nhập mật khẩu..."
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />

      <button onClick={handleLogin} disabled={state.loading}>
        Đăng nhập
      </button>

      {state.loading && <p className="loading">⏳ Đang đăng nhập...</p>}
      {state.success && <p className="success">✅ Đăng nhập thành công!</p>}
      {state.error && <p className="error">❌ Sai tên hoặc mật khẩu!</p>}
    </div>
  );
};

export default Bai8;
