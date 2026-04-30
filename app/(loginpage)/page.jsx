"use client";

import { useState } from "react";
import Image from "next/image";
import { IconBuildingWarehouse } from "@tabler/icons-react";
import "./login.css";

// Tabler Icons as inline SVG components
const IconLock = ({ size = 20, stroke = 1.5 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={stroke} strokeLinecap="round" strokeLinejoin="round">
    <rect x="5" y="11" width="14" height="10" rx="2" />
    <path d="M12 3a4 4 0 0 1 4 4v4H8V7a4 4 0 0 1 4-4z" />
  </svg>
);

const IconEye = ({ size = 20, stroke = 1.5 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={stroke} strokeLinecap="round" strokeLinejoin="round">
    <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
    <circle cx="12" cy="12" r="3" />
  </svg>
);

const IconEyeOff = ({ size = 20, stroke = 1.5 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={stroke} strokeLinecap="round" strokeLinejoin="round">
    <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94" />
    <path d="M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24" />
    <line x1="1" y1="1" x2="23" y2="23" />
  </svg>
);

const IconKey = ({ size = 20, stroke = 1.5 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={stroke} strokeLinecap="round" strokeLinejoin="round">
    <circle cx="8" cy="15" r="4" />
    <line x1="10.85" y1="12.15" x2="19" y2="4" />
    <line x1="18" y1="5" x2="20" y2="7" />
    <line x1="15" y1="8" x2="17" y2="10" />
  </svg>
);

const IconX = ({ size = 20, stroke = 1.5 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={stroke} strokeLinecap="round" strokeLinejoin="round">
    <line x1="18" y1="6" x2="6" y2="18" />
    <line x1="6" y1="6" x2="18" y2="18" />
  </svg>
);

const IconCheck = ({ size = 20, stroke = 1.5 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={stroke} strokeLinecap="round" strokeLinejoin="round">
    <polyline points="20,6 9,17 4,12" />
  </svg>
);

const IconShield = ({ size = 20, stroke = 1.5 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={stroke} strokeLinecap="round" strokeLinejoin="round">
    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
  </svg>
);

export default function LoginPage() {
  const [showPassword, setShowPassword] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [showOldPass, setShowOldPass] = useState(false);
  const [showNewPass, setShowNewPass] = useState(false);
  const [showConfirmPass, setShowConfirmPass] = useState(false);
  const [loginForm, setLoginForm] = useState({ username: "", password: "" });
  const [changeForm, setChangeForm] = useState({ oldPassword: "", newPassword: "", confirmPassword: "" });
  const [successMsg, setSuccessMsg] = useState("");

  const handleLogin = (e) => {
    e.preventDefault();
    console.log("Login:", loginForm);
  };

  const handleChangePassword = (e) => {
    e.preventDefault();
    if (changeForm.newPassword !== changeForm.confirmPassword) return;
    setSuccessMsg("Password berhasil diubah!");
    setTimeout(() => {
      setSuccessMsg("");
      setShowModal(false);
      setChangeForm({ oldPassword: "", newPassword: "", confirmPassword: "" });
    }, 2000);
  };

  return (
    <>
      <div className="login-container">
        {/* Left Side - Form 40% */}
        <div className="login-form">
          <div className="form-corner-decor" />
          
          <div className="form-wrapper">
            <div className="form-header">
              <div className="form-eyebrow">Warehouse System</div>
              <h1 className="form-title">Masuk ke<br />Akun Anda</h1>
              <div className="form-divider">
                <div className="form-divider-line" />
                <div className="form-divider-diamond" />
              </div>
            </div>

            <form onSubmit={handleLogin}>
              <div className="field-group">
                <label className="field-label">Username</label>
                <div className="field-wrapper">
                  <span className="field-icon"><IconBuildingWarehouse size={18} /></span>
                  <input
                    type="text"
                    className="field-input"
                    placeholder="Username"
                    value={loginForm.username}
                    onChange={e => {
                      const value = e.target.value.replace(/[^a-zA-Z0-9]/g, '');
                      setLoginForm({ ...loginForm, username: value });
                    }}
                    pattern="[a-zA-Z0-9]+"
                    required
                  />
                </div>
              </div>

              <div className="field-group">
                <label className="field-label">Password</label>
                <div className="field-wrapper">
                  <span className="field-icon"><IconLock size={18} /></span>
                  <input
                    type={showPassword ? "text" : "password"}
                    className="field-input"
                    placeholder="Kata sandi Anda"
                    value={loginForm.password}
                    onChange={e => setLoginForm({ ...loginForm, password: e.target.value })}
                    required
                  />
                  <button
                    type="button"
                    className="field-toggle"
                    onClick={() => setShowPassword(!showPassword)}
                    aria-label="Toggle password visibility"
                  >
                    {showPassword ? <IconEyeOff size={17} /> : <IconEye size={17} />}
                  </button>
                </div>
              </div>

              <button type="submit" className="btn-primary">
                Masuk
              </button>
            </form>

            <div className="form-footer">
              <button className="btn-link" onClick={() => setShowModal(true)}>
                <IconKey size={15} />
                Ganti Password
              </button>
            </div>
          </div>
        </div>

        {/* Right Side - Image 60% */}
        <div className="login-image">
          <img src="/warehouse2.jpg" alt="Gunjaya Warehouse" />
          <div className="image-overlay" />
          <div className="image-corner-decor" />
          <div className="image-badge">
            <div className="image-badge-text">Est. 2026 · Gunjaya</div>
            <div className="image-badge-sub">Warehouse Management System</div>
          </div>
        </div>
      </div>

      {/* Change Password */}
      {showModal && (
        <div className="modal-backdrop" onClick={e => e.target === e.currentTarget && setShowModal(false)}>
          <div className="modal-box">
            <div className="modal-header">
              <div className="modal-eyebrow">Keamanan Akun</div>
              <h2 className="modal-title">Ganti Password</h2>
              <button className="modal-close" onClick={() => setShowModal(false)} aria-label="Tutup">
                <IconX size={16} />
              </button>
            </div>

            <div className="modal-body">
              <div className="modal-divider" />

              {successMsg && (
                <div className="success-banner">
                  <IconCheck size={18} />
                  {successMsg}
                </div>
              )}

              <form onSubmit={handleChangePassword}>
                <div className="field-group">
                  <label className="field-label">Password Lama</label>
                  <div className="field-wrapper">
                    <span className="field-icon"><IconShield size={18} /></span>
                    <input
                      type={showOldPass ? "text" : "password"}
                      className="field-input"
                      placeholder="Password saat ini"
                      value={changeForm.oldPassword}
                      onChange={e => setChangeForm({ ...changeForm, oldPassword: e.target.value })}
                      required
                    />
                    <button type="button" className="field-toggle" onClick={() => setShowOldPass(!showOldPass)}>
                      {showOldPass ? <IconEyeOff size={17} /> : <IconEye size={17} />}
                    </button>
                  </div>
                </div>

                <div className="field-group">
                  <label className="field-label">Password Baru</label>
                  <div className="field-wrapper">
                    <span className="field-icon"><IconLock size={18} /></span>
                    <input
                      type={showNewPass ? "text" : "password"}
                      className="field-input"
                      placeholder="Password baru"
                      value={changeForm.newPassword}
                      onChange={e => setChangeForm({ ...changeForm, newPassword: e.target.value })}
                      required
                    />
                    <button type="button" className="field-toggle" onClick={() => setShowNewPass(!showNewPass)}>
                      {showNewPass ? <IconEyeOff size={17} /> : <IconEye size={17} />}
                    </button>
                  </div>
                </div>

                <div className="field-group">
                  <label className="field-label">Konfirmasi Password Baru</label>
                  <div className="field-wrapper">
                    <span className="field-icon"><IconLock size={18} /></span>
                    <input
                      type={showConfirmPass ? "text" : "password"}
                      className="field-input"
                      placeholder="Ulangi password baru"
                      value={changeForm.confirmPassword}
                      onChange={e => setChangeForm({ ...changeForm, confirmPassword: e.target.value })}
                      required
                    />
                    <button type="button" className="field-toggle" onClick={() => setShowConfirmPass(!showConfirmPass)}>
                      {showConfirmPass ? <IconEyeOff size={17} /> : <IconEye size={17} />}
                    </button>
                  </div>
                </div>

                {changeForm.newPassword && changeForm.confirmPassword && changeForm.newPassword !== changeForm.confirmPassword && (
                  <p style={{ color: "#e74c3c", fontFamily: "var(--font-geist-sans)", fontSize: "13px", marginBottom: "12px" }}>
                    Password baru tidak cocok.
                  </p>
                )}

                <button
                  type="submit"
                  className="btn-primary"
                  disabled={!!successMsg}
                  style={{ opacity: successMsg ? 0.6 : 1, cursor: successMsg ? "not-allowed" : "pointer" }}
                >
                  Simpan Password Baru
                </button>
              </form>
            </div>
          </div>
        </div>
      )}
    </>
  );
}