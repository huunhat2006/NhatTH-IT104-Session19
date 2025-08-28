import React, { useState, useEffect } from 'react';
import './Bai4.css';

const Bai4 = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [nameError, setNameError] = useState('');
  const [emailError, setEmailError] = useState('');
  const [isValid, setIsValid] = useState(false);

  const validateName = (value: string) => {
    if (!value.trim()) {
      setNameError('Trường này là bắt buộc');
    } else {
      setNameError('');
    }
  };

  const validateEmail = (value: string) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!value.trim()) {
      setEmailError('Trường này là bắt buộc');
    } else if (!emailRegex.test(value)) {
      setEmailError('Email không hợp lệ');
    } else {
      setEmailError('');
    }
  };

  useEffect(() => {
    setIsValid(!nameError && !emailError && name && email);
  }, [nameError, emailError, name, email]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    validateName(name);
    validateEmail(email);

    if (isValid) {
      alert('Gửi thành công!');
    }
  };

  return (
    <form className="bai4" onSubmit={handleSubmit}>
      <h2 className="h2">Đăng ký thông tin</h2>

      <label>Họ tên</label>
      <input
        type="text"
        placeholder="Nhập họ tên..."
        className="input"
        value={name}
        onChange={(e) => {
          setName(e.target.value);
          validateName(e.target.value);
        }}
      />
      {nameError && <p className="error">{nameError}</p>}

      <label>Email</label>
      <input
        type="text"
        placeholder="example@gmail.com"
        className="input"
        value={email}
        onChange={(e) => {
          setEmail(e.target.value);
          validateEmail(e.target.value);
        }}
      />
      {emailError && <p className="error">{emailError}</p>}

      <button type="submit" className="button" disabled={!isValid}>
        Gửi
      </button>
    </form>
  );
};

export default Bai4;
