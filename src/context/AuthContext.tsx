import React, { createContext, useContext, useState, useEffect } from 'react';

export interface UserProfile {
  name: string;
  email: string;
  phone: string;
  gender?: string;
  birthday?: string;
  whatsappOptIn: boolean;
}

interface SavedUser extends UserProfile {
  password?: string;
}

interface AuthContextProps {
  user: UserProfile | null;
  setUser: React.Dispatch<React.SetStateAction<UserProfile | null>>;
  savedUsers: SavedUser[];
  activeOtpCode: string | null;
  otpFlowType: 'signup' | 'forgot' | null;
  tempSignupData: SavedUser | null;
  recoveryEmail: string | null;
  login: (emailOrPhone: string, password: string) => { success: boolean; message: string };
  signup: (userData: SavedUser) => { success: boolean; message: string };
  verifyOTP: (code: string) => { success: boolean; message: string };
  resendOTP: () => void;
  requestPasswordReset: (emailOrPhone: string) => { success: boolean; message: string };
  resetPassword: (newPassword: string) => { success: boolean; message: string };
  logout: () => void;
  sendVerificationToast: (code: string) => void;
}

const AuthContext = createContext<AuthContextProps | undefined>(undefined);

// Preset mock users to test immediately
const DEFAULT_SAVED_USERS: SavedUser[] = [
  {
    name: 'Priya Sharma',
    email: 'user@aria.com',
    phone: '9876543210',
    gender: 'Female',
    birthday: '1995-12-15',
    whatsappOptIn: true,
    password: 'Password123'
  }
];

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<UserProfile | null>(() => {
    const local = localStorage.getItem('aria_current_user');
    return local ? JSON.parse(local) : null;
  });

  const [savedUsers, setSavedUsers] = useState<SavedUser[]>(() => {
    const local = localStorage.getItem('aria_saved_users');
    if (local) return JSON.parse(local);
    localStorage.setItem('aria_saved_users', JSON.stringify(DEFAULT_SAVED_USERS));
    return DEFAULT_SAVED_USERS;
  });

  // Flow control states
  const [activeOtpCode, setActiveOtpCode] = useState<string | null>(null);
  const [otpFlowType, setOtpFlowType] = useState<'signup' | 'forgot' | null>(null);
  const [tempSignupData, setTempSignupData] = useState<SavedUser | null>(null);
  const [recoveryEmail, setRecoveryEmail] = useState<string | null>(null);

  useEffect(() => {
    if (user) {
      localStorage.setItem('aria_current_user', JSON.stringify(user));
    } else {
      localStorage.removeItem('aria_current_user');
    }
  }, [user]);

  useEffect(() => {
    localStorage.setItem('aria_saved_users', JSON.stringify(savedUsers));
  }, [savedUsers]);

  // Generate simulated SMS/Email OTP code
  const generateOTP = () => {
    const code = Math.floor(100000 + Math.random() * 900000).toString();
    setActiveOtpCode(code);
    return code;
  };

  const sendVerificationToast = (code: string) => {
    // We send a stylish system message using custom alerts or log
    setTimeout(() => {
      // Trigger native toast message or alert if needed
      console.log(`[ARIA SECURITY] Simulated SMS/Email dispatched to user containing dynamic OTP: ${code}`);
    }, 200);
  };

  const login = (emailOrPhone: string, password: string) => {
    const cleanInput = emailOrPhone.trim().toLowerCase();
    const found = savedUsers.find(
      (u) => u.email.toLowerCase() === cleanInput || u.phone === cleanInput
    );

    if (!found) {
      return { success: false, message: 'No registered account found with this email or phone.' };
    }

    if (found.password !== password) {
      return { success: false, message: 'Incorrect password. Please try again.' };
    }

    // Log user in
    const { password: _, ...profile } = found;
    setUser(profile);
    return { success: true, message: `Welcome back, ${profile.name}!` };
  };

  const signup = (userData: SavedUser) => {
    const emailExists = savedUsers.some(
      (u) => u.email.toLowerCase() === userData.email.trim().toLowerCase()
    );
    if (emailExists) {
      return { success: false, message: 'An account with this email already exists.' };
    }

    const phoneExists = savedUsers.some(
      (u) => u.phone === userData.phone.trim()
    );
    if (phoneExists) {
      return { success: false, message: 'An account with this phone number already exists.' };
    }

    // Temporarily stash signup data, dispatch OTP code
    setTempSignupData(userData);
    setOtpFlowType('signup');
    const otp = generateOTP();
    sendVerificationToast(otp);

    return { success: true, message: 'OTP code generated. Please verify your phone/email.' };
  };

  const verifyOTP = (code: string) => {
    if (!activeOtpCode || code !== activeOtpCode) {
      return { success: false, message: 'Invalid verification code. Please check your OTP and try again.' };
    }

    // Success flow based on active type
    if (otpFlowType === 'signup' && tempSignupData) {
      setSavedUsers((prev) => [...prev, tempSignupData]);
      const { password: _, ...profile } = tempSignupData;
      setUser(profile);
      
      // Reset flow helper states
      setTempSignupData(null);
      setOtpFlowType(null);
      setActiveOtpCode(null);
      return { success: true, message: 'Account successfully verified! Welcome to ARIA.' };
    } 
    
    if (otpFlowType === 'forgot') {
      // Allow proceeding to reset password
      return { success: true, message: 'OTP verified. Please set your new password.' };
    }

    return { success: false, message: 'No active verification flow found.' };
  };

  const resendOTP = () => {
    const otp = generateOTP();
    sendVerificationToast(otp);
  };

  const requestPasswordReset = (emailOrPhone: string) => {
    const cleanInput = emailOrPhone.trim().toLowerCase();
    const found = savedUsers.find(
      (u) => u.email.toLowerCase() === cleanInput || u.phone === cleanInput
    );

    if (!found) {
      return { success: false, message: 'No active account found with this user identity.' };
    }

    // Start recovery process
    setRecoveryEmail(found.email);
    setOtpFlowType('forgot');
    const otp = generateOTP();
    sendVerificationToast(otp);

    return { success: true, message: 'OTP sent! Please complete verification.' };
  };

  const resetPassword = (newPassword: string) => {
    if (!recoveryEmail) {
      return { success: false, message: 'Session expired. Please request recovery again.' };
    }

    setSavedUsers((prev) =>
      prev.map((u) => {
        if (u.email.toLowerCase() === recoveryEmail.toLowerCase()) {
          return { ...u, password: newPassword };
        }
        return u;
      })
    );

    // Auto-login after password reset
    const updatedUser = savedUsers.find((u) => u.email.toLowerCase() === recoveryEmail.toLowerCase());
    if (updatedUser) {
      const { password: _, ...profile } = updatedUser;
      setUser({ ...profile });
    }

    // Clean up
    setRecoveryEmail(null);
    setOtpFlowType(null);
    setActiveOtpCode(null);

    return { success: true, message: 'Your password has been reset. You are now logged in.' };
  };

  const logout = () => {
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{
      user,
      setUser,
      savedUsers,
      activeOtpCode,
      otpFlowType,
      tempSignupData,
      recoveryEmail,
      login,
      signup,
      verifyOTP,
      resendOTP,
      requestPasswordReset,
      resetPassword,
      logout,
      sendVerificationToast
    }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
