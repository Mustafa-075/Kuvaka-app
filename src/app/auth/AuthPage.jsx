import React, { useState } from 'react';
import CountrySelect from '../../components/CountrySelect';
import { useDispatch, useSelector } from 'react-redux';
import { sendOtp, verifyOtp } from '../../redux/authSlice';
import { toast } from 'react-toastify';
import { useNavigate } from 'react-router-dom';

export default function AuthPage() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { otpSent, otp, user } = useSelector((state) => state.auth);

  const [country, setCountry] = useState(null);
  const [phone, setPhone] = useState('');
  const [inputOtp, setInputOtp] = useState('');

  const handleSendOtp = () => {
    if (!country || !phone.trim()) {
      toast.error('Select country and enter phone');
      return;
    }
    dispatch(sendOtp());
    toast.success('OTP sent (check console)');
  };

  const handleVerify = () => {
    if (inputOtp === otp) {
      dispatch(verifyOtp({ otp: inputOtp, phone, country }));
      toast.success('Login successful');
      navigate('/');
    } else {
      toast.error('Invalid OTP');
    }
  };

  return (
    <div className="max-w-md mx-auto mt-8 border rounded p-6 bg-white dark:bg-gray-800">
      <h2 className="text-xl font-semibold mb-4">Sign in with phone</h2>
      <CountrySelect value={country} onChange={setCountry} />
      <input
        value={phone}
        onChange={(e) => setPhone(e.target.value)}
        placeholder="Phone"
        className="w-full border rounded p-2 mt-3"
      />
      {!otpSent ? (
        <button
          onClick={handleSendOtp}
          className="w-full mt-4 bg-blue-600 text-white rounded p-2"
        >
          Send OTP
        </button>
      ) : (
        <div className="mt-4">
          <input
            value={inputOtp}
            onChange={(e) => setInputOtp(e.target.value)}
            placeholder="Enter OTP"
            className="w-full border rounded p-2"
          />
          <button
            onClick={handleVerify}
            className="w-full mt-3 bg-green-600 text-white rounded p-2"
          >
            Verify OTP
          </button>
        </div>
      )}
    </div>
  );
}
