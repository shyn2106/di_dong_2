import { useState } from 'react';
import { toast } from 'sonner';

interface LoginProps {
  onBack: () => void;
  onSuccess: (user: any) => void;
  onSwitchToRegister: () => void;
}

export default function Login({
  onBack,
  onSuccess,
  onSwitchToRegister
}: LoginProps) {

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleLogin = () => {
    const users = JSON.parse(localStorage.getItem("users") || "[]");
    const user = users.find(
      (u: any) => u.email === email && u.password === password
    );

    if (!user) {
      toast.error("Sai email hoặc mật khẩu!");
      return;
    }

    localStorage.setItem("currentUser", JSON.stringify(user));
    toast.success("Đăng nhập thành công!");
    onSuccess(user);
  };

  return (
    <div className="p-8 bg-white shadow-xl rounded-2xl max-w-sm mx-auto mt-16 border border-indigo-100">
      <h2 className="text-3xl font-extrabold mb-6 text-indigo-700 text-center">
        Đăng nhập 🔑
      </h2>

      <input
        className="w-full p-3 mb-4 border border-gray-300 rounded-lg"
        placeholder="Email"
        value={email}
        onChange={e => setEmail(e.target.value)}
      />

      <input
        className="w-full p-3 mb-6 border border-gray-300 rounded-lg"
        type="password"
        placeholder="Mật khẩu"
        value={password}
        onChange={e => setPassword(e.target.value)}
      />

      <button
        onClick={handleLogin}
        className="w-full p-3 bg-indigo-600 text-white rounded-lg mb-3"
      >
        Đăng nhập
      </button>

      <button
        onClick={onSwitchToRegister}
        className="w-full p-3 bg-teal-500 text-white rounded-lg mb-4"
      >
        Đăng ký tài khoản
      </button>

      <button
        onClick={onBack}
        className="w-full p-3 text-gray-600 bg-gray-100 rounded-lg"
      >
        Quay lại trang chủ
      </button>
    </div>
  );
}
