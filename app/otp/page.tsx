'use client';
import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation'; // ✅ Next.js ka router import

const OtpPage = () => {
  const router = useRouter(); // ✅ router initialize
  const [otp, setOtp] = useState(['', '', '', '', '', '']);
  const [isLoading, setIsLoading] = useState(false);
  const [timer, setTimer] = useState(30);
  const [generatedOtp, setGeneratedOtp] = useState('');
  const [phoneWithCode, setPhoneWithCode] = useState('');

  // Generate random OTP on page load
  useEffect(() => {
    const randomOtp = Math.floor(100000 + Math.random() * 900000).toString();
    setGeneratedOtp(randomOtp);
    alert(`DEMO: Your OTP is ${randomOtp} (This is for testing only)`);

    // URL parameters se phone number lo
    const urlParams = new URLSearchParams(window.location.search);
    setPhoneWithCode(urlParams.get('phone') || '');
  }, []);

  useEffect(() => {
    if (timer > 0) {
      const countdown = setTimeout(() => setTimer(timer - 1), 1000);
      return () => clearTimeout(countdown);
    }
  }, [timer]);

  const handleOtpChange = (value: string, index: number) => {
    if (/^\d?$/.test(value)) {
      const newOtp = [...otp];
      newOtp[index] = value;
      setOtp(newOtp);

      // Auto focus next input
      if (value && index < 5) {
        const nextInput = document.getElementById(`otp-${index + 1}`);
        if (nextInput) (nextInput as HTMLInputElement).focus();
      }
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const enteredOtp = otp.join('');

    if (enteredOtp.length === 6) {
      setIsLoading(true);

      // Simulate OTP verification
      setTimeout(() => {
        setIsLoading(false);

        if (enteredOtp === generatedOtp) {
          alert('✅ OTP Verified Successfully! Redirecting to chat...');

          // ✅ Next.js redirect (no reload problem on Vercel)
          router.push(`/chat?phone=${phoneWithCode}`);

        } else {
          alert('❌ Invalid OTP! Please try again.');
          setOtp(['', '', '', '', '', '']);
          const firstInput = document.getElementById('otp-0');
          if (firstInput) (firstInput as HTMLInputElement).focus();
        }
      }, 1500);
    }
  };

  const handleResendOtp = () => {
    const newOtp = Math.floor(100000 + Math.random() * 900000).toString();
    setGeneratedOtp(newOtp);
    setTimer(30);
    setOtp(['', '', '', '', '', '']);
    alert(`DEMO: New OTP sent - ${newOtp} (This is for testing only)`);
  };

  return (
    <div>
      <div className="chatboard-container">
        {/* Header */}
        <div className="chatboard-header">
          <div className="logo-container">
            <div className="logo-bubble">💬</div>
            <div className="app-name">ChatBoard</div>
          </div>
          <p className="encryption-text">
            Your personal messages are end-to-end encrypted
          </p>
        </div>

        {/* OTP Form Section */}
        <div className="form-section">
          <div className="section-title">
            <h2 className="main-title">Enter verification code</h2>
            <p className="subtitle">
              We have sent a 6-digit code to <br />
              <strong>{phoneWithCode}</strong>
            </p>

            {/* DEMO OTP Display - Testing ke liye */}
            <div style={{
              background: '#fef2f2',
              border: '2px dashed #dc2626',
              padding: '10px',
              borderRadius: '8px',
              marginTop: '10px',
              fontSize: '14px',
              color: '#dc2626',
              textAlign: 'center'
            }}>
              🧪 <strong>DEMO OTP:</strong> {generatedOtp}<br />
              <small>(For testing purposes only)</small>
            </div>
          </div>

          <form onSubmit={handleSubmit}>
            {/* OTP Inputs */}
            <div className="form-group">
              <label className="form-label">Enter 6-digit code</label>
              <div className="otp-container">
                {otp.map((digit, index) => (
                  <input
                    key={index}
                    id={`otp-${index}`}
                    type="text"
                    maxLength={1}
                    value={digit}
                    onChange={(e) => handleOtpChange(e.target.value, index)}
                    className="otp-input"
                  />
                ))}
              </div>
            </div>

            {/* Verify Button */}
            <button
              type="submit"
              className="next-button"
              disabled={otp.join('').length !== 6 || isLoading}
            >
              {isLoading ? (
                <span>Verifying...</span>
              ) : (
                'Verify & Continue'
              )}
            </button>
          </form>

          {/* Resend OTP */}
          <div className="footer">
            <p className="footer-text">
              Didn't receive code?{' '}
              {timer > 0 ? (
                <span>Resend in {timer}s</span>
              ) : (
                <span
                  className="footer-link"
                  onClick={handleResendOtp}
                  style={{ cursor: 'pointer' }}
                >
                  Resend OTP
                </span>
              )}
            </p>

            <p className="footer-text" style={{ marginTop: '10px' }}>
              <span
                className="footer-link"
                onClick={() => router.push('/')}
                style={{ cursor: 'pointer' }}
              >
                ← Change phone number
              </span>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OtpPage;
