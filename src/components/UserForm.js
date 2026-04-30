import { useState, useEffect } from "react";

const initialForm = {
  name: "",
  email: "",
  role: "Member",
  password: "",
  confirmPassword: "",
  registrationDate: "",
};

const UserForm = ({ addUser }) => {
  const [formData, setFormData] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  const [success, setSuccess] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [passwordStrength, setPasswordStrength] = useState({
    score: 0,
    label: "",
    color: "",
    checks: {
      length: false,
      uppercase: false,
      lowercase: false,
      number: false,
      special: false,
    },
  });

  // ---------- SET DEFAULT DATE ON MOUNT ----------
  useEffect(() => {
    const today = new Date().toISOString().split("T")[0];
    setFormData((prev) => ({ ...prev, registrationDate: today }));
  }, []);

  // ---------- PASSWORD STRENGTH CHECKER ----------
  useEffect(() => {
    const pw = formData.password;
    const checks = {
      length: pw.length >= 8,
      uppercase: /[A-Z]/.test(pw),
      lowercase: /[a-z]/.test(pw),
      number: /[0-9]/.test(pw),
      special: /[!@#$%^&*(),.?":{}|<>_]/.test(pw),
    };

    const passed = Object.values(checks).filter(Boolean).length;

    let label = "Very Weak";
    let color = "#ff7675";
    if (passed === 0 || passed === 1) {
      label = "Very Weak";
      color = "#ff7675";
    } else if (passed === 2) {
      label = "Weak";
      color = "#fab1a0";
    } else if (passed === 3) {
      label = "Fair";
      color = "#fdcb6e";
    } else if (passed === 4) {
      label = "Strong";
      color = "#00b894";
    } else if (passed === 5) {
      label = "Very Strong";
      color = "#00cec9";
    }

    setPasswordStrength({ score: passed, label, color, checks });
  }, [formData.password]);

  // ---------- REAL-TIME VALIDATION ----------
  const validateField = (name, value) => {
    const errs = {};

    switch (name) {
      case "name":
        if (!value.trim()) errs.name = "Name is required";
        else if (value.trim().length < 2)
          errs.name = "Name must be at least 2 characters";
        else if (value.trim().length > 50)
          errs.name = "Name must be under 50 characters";
        break;

      case "email":
        if (!value.trim()) errs.email = "Email is required";
        else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value))
          errs.email = "Invalid email format (e.g., name@domain.com)";
        else if (!value.toLowerCase().endsWith("@gmail.com"))
          errs.email = "Only @gmail.com emails are allowed";
        else if (value.split("@")[0].length < 3)
          errs.email = "Email username must be at least 3 characters";
        break;

      case "registrationDate":
        if (!value) errs.registrationDate = "Registration date is required";
        else {
          const selected = new Date(value);
          const today = new Date();
          today.setHours(23, 59, 59, 999);

          if (selected > today)
            errs.registrationDate = "Registration date cannot be in the future";
          
          const minDate = new Date();
          minDate.setFullYear(minDate.getFullYear() - 1);
          if (selected < minDate)
            errs.registrationDate = "Registration date cannot be more than 1 year ago";
        }
        break;

      case "password":
        if (!value) errs.password = "Password is required";
        else if (value.length < 8)
          errs.password = "Password must be at least 8 characters";
        else if (!/[A-Z]/.test(value))
          errs.password = "Must contain an uppercase letter";
        else if (!/[a-z]/.test(value))
          errs.password = "Must contain a lowercase letter";
        else if (!/[0-9]/.test(value))
          errs.password = "Must contain a number";
        else if (!/[!@#$%^&*(),.?":{}|<>_]/.test(value))
          errs.password = "Must contain a special character (!@#$%^&* etc.)";
        break;

      case "confirmPassword":
        if (!value) errs.confirmPassword = "Please confirm your password";
        else if (value !== formData.password)
          errs.confirmPassword = "Passwords do not match";
        break;

      default:
        break;
    }

    return errs;
  };

  // ---------- HANDLE CHANGE ----------
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));

    if (touched[name]) {
      const fieldError = validateField(name, value);
      setErrors((prev) => ({
        ...prev,
        [name]: fieldError[name] || "",
      }));
    }

    if (success) setSuccess(false);
  };

  // ---------- HANDLE BLUR ----------
  const handleBlur = (e) => {
    const { name, value } = e.target;
    setTouched((prev) => ({ ...prev, [name]: true }));

    const fieldError = validateField(name, value);
    setErrors((prev) => ({
      ...prev,
      [name]: fieldError[name] || "",
    }));
  };

  // ---------- FULL VALIDATION ----------
  const validateAll = () => {
    const allErrors = {};
    const fields = ["name", "email", "registrationDate", "password", "confirmPassword"];
    fields.forEach((field) => {
      const fieldError = validateField(field, formData[field]);
      Object.assign(allErrors, fieldError);
    });
    return allErrors;
  };

  // ---------- SUBMIT ----------
  const handleSubmit = (e) => {
    e.preventDefault();
    setTouched({
      name: true,
      email: true,
      registrationDate: true,
      password: true,
      confirmPassword: true,
    });

    const validationErrors = validateAll();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    const { confirmPassword, ...userData } = formData;
    addUser({ ...userData, password: "••••••••" });
    setFormData({ ...initialForm, registrationDate: new Date().toISOString().split("T")[0] });
    setTouched({});
    setErrors({});
    setSuccess(true);
    setTimeout(() => setSuccess(false), 4000);
  };

  // ---------- PASSWORD STRENGTH BAR ----------
  const strengthPercent = (passwordStrength.score / 5) * 100;

  return (
    <form onSubmit={handleSubmit} noValidate>
      {success && (
        <div className="success-message">
          <span>✅</span> User registered successfully!
        </div>
      )}

      {/* ---------- NAME ---------- */}
      <div className="form-group">
        <label htmlFor="name">Full Name</label>
        <input
          type="text"
          id="name"
          name="name"
          value={formData.name}
          onChange={handleChange}
          onBlur={handleBlur}
          placeholder="e.g., John Doe"
          className={errors.name && touched.name ? "input-error" : ""}
        />
        {errors.name && touched.name && (
          <div className="error-text">{errors.name}</div>
        )}
      </div>

      {/* ---------- EMAIL ---------- */}
      <div className="form-group">
        <label htmlFor="email">Email Address</label>
        <input
          type="email"
          id="email"
          name="email"
          value={formData.email}
          onChange={handleChange}
          onBlur={handleBlur}
          placeholder="e.g., john@gmail.com"
          className={errors.email && touched.email ? "input-error" : ""}
        />
        {formData.email && !errors.email && formData.email.endsWith("@gmail.com") && (
          <div className="validation-pass">✅ Valid Gmail address</div>
        )}
        {errors.email && touched.email && (
          <div className="error-text">{errors.email}</div>
        )}
      </div>

      {/* ---------- REGISTRATION DATE ---------- */}
      <div className="form-group">
        <label htmlFor="registrationDate">Registration Date</label>
        <input
          type="date"
          id="registrationDate"
          name="registrationDate"
          value={formData.registrationDate}
          onChange={handleChange}
          onBlur={handleBlur}
          className={errors.registrationDate && touched.registrationDate ? "input-error" : ""}
        />
        <div className="field-hint">
          📅 Must be today or in the past (within the last year)
        </div>
        {errors.registrationDate && touched.registrationDate && (
          <div className="error-text">{errors.registrationDate}</div>
        )}
      </div>

      {/* ---------- PASSWORD WITH EYE ---------- */}
      <div className="form-group">
        <label htmlFor="password">Password</label>
        <div className="password-wrapper">
          <input
            type={showPassword ? "text" : "password"}
            id="password"
            name="password"
            value={formData.password}
            onChange={handleChange}
            onBlur={handleBlur}
            placeholder="Create a strong password"
            className={
              errors.password && touched.password ? "input-error" : ""
            }
          />
          <button
            type="button"
            className="toggle-password-btn"
            onClick={() => setShowPassword((prev) => !prev)}
            tabIndex={-1}
            aria-label={showPassword ? "Hide password" : "Show password"}
            title={showPassword ? "Hide password" : "Show password"}
          >
            {showPassword ? (
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94" />
                <path d="M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19" />
                <line x1="1" y1="1" x2="23" y2="23" />
                <path d="M14.12 14.12a3 3 0 1 1-4.24-4.24" />
              </svg>
            ) : (
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
                <circle cx="12" cy="12" r="3" />
              </svg>
            )}
          </button>
        </div>

        {formData.password.length > 0 && (
          <div className="password-strength">
            <div className="strength-bar-track">
              <div
                className="strength-bar-fill"
                style={{
                  width: `${strengthPercent}%`,
                  background: passwordStrength.color,
                  boxShadow: `0 0 12px ${passwordStrength.color}40`,
                }}
              />
            </div>
            <span className="strength-label" style={{ color: passwordStrength.color }}>
              {passwordStrength.label}
            </span>
          </div>
        )}

        {formData.password.length > 0 && (
          <div className="password-checks">
            <div className={`check-item ${passwordStrength.checks.length ? "passed" : ""}`}>
              <span className="check-icon">{passwordStrength.checks.length ? "✅" : "⬜"}</span>
              At least 8 characters
            </div>
            <div className={`check-item ${passwordStrength.checks.uppercase ? "passed" : ""}`}>
              <span className="check-icon">{passwordStrength.checks.uppercase ? "✅" : "⬜"}</span>
              One uppercase letter (A-Z)
            </div>
            <div className={`check-item ${passwordStrength.checks.lowercase ? "passed" : ""}`}>
              <span className="check-icon">{passwordStrength.checks.lowercase ? "✅" : "⬜"}</span>
              One lowercase letter (a-z)
            </div>
            <div className={`check-item ${passwordStrength.checks.number ? "passed" : ""}`}>
              <span className="check-icon">{passwordStrength.checks.number ? "✅" : "⬜"}</span>
              One number (0-9)
            </div>
            <div className={`check-item ${passwordStrength.checks.special ? "passed" : ""}`}>
              <span className="check-icon">{passwordStrength.checks.special ? "✅" : "⬜"}</span>
              One special character (!@#$%^&*)
            </div>
          </div>
        )}

        {errors.password && touched.password && (
          <div className="error-text">{errors.password}</div>
        )}
      </div>

      {/* ---------- CONFIRM PASSWORD WITH EYE ---------- */}
      <div className="form-group">
        <label htmlFor="confirmPassword">Confirm Password</label>
        <div className="password-wrapper">
          <input
            type={showConfirmPassword ? "text" : "password"}
            id="confirmPassword"
            name="confirmPassword"
            value={formData.confirmPassword}
            onChange={handleChange}
            onBlur={handleBlur}
            placeholder="Re-enter your password"
            className={errors.confirmPassword && touched.confirmPassword ? "input-error" : ""}
          />
          <button
            type="button"
            className="toggle-password-btn"
            onClick={() => setShowConfirmPassword((prev) => !prev)}
            tabIndex={-1}
            aria-label={showConfirmPassword ? "Hide password" : "Show password"}
            title={showConfirmPassword ? "Hide password" : "Show password"}
          >
            {showConfirmPassword ? (
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94" />
                <path d="M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19" />
                <line x1="1" y1="1" x2="23" y2="23" />
                <path d="M14.12 14.12a3 3 0 1 1-4.24-4.24" />
              </svg>
            ) : (
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
                <circle cx="12" cy="12" r="3" />
              </svg>
            )}
          </button>
        </div>
        {formData.confirmPassword.length > 0 && formData.password === formData.confirmPassword && (
          <div className="match-success">✅ Passwords match</div>
        )}
        {errors.confirmPassword && touched.confirmPassword && (
          <div className="error-text">{errors.confirmPassword}</div>
        )}
      </div>

      {/* ---------- ROLE ---------- */}
      <div className="form-group">
        <label htmlFor="role">Role</label>
        <select
          id="role"
          name="role"
          value={formData.role}
          onChange={handleChange}
          onBlur={handleBlur}
        >
          <option value="Member">Member</option>
          <option value="Team Leader">Team Leader</option>
        </select>
      </div>

      <button type="submit" className="btn-submit">
        ➕ Register User
      </button>
    </form>
  );
};

export default UserForm;