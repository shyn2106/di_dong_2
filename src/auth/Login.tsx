// import { useState } from 'react';
// import { toast } from 'sonner';

// interface LoginProps {
//   onBack: () => void;
//   onSuccess: (user: any) => void;
//   onSwitchToRegister: () => void;
// }

// export default function Login({
//   onBack,
//   onSuccess,
//   onSwitchToRegister
// }: LoginProps) {

//   const [email, setEmail] = useState('');
//   const [password, setPassword] = useState('');
//   const [isForgot, setIsForgot] = useState(false);
//   const [newPassword, setNewPassword] = useState('');


//   const handleLogin = () => {
//     const users = JSON.parse(localStorage.getItem("users") || "[]");
//     const user = users.find(
//       (u: any) => u.email === email && u.password === password
//     );

//     if (!user) {
//       toast.error("Sai email hoặc mật khẩu!");
//       return;
//     }

//     localStorage.setItem("currentUser", JSON.stringify(user));
//     toast.success("Đăng nhập thành công!");
//     onSuccess(user);
//   };
//   const handleForgotPassword = () => {
//   if (!email) {
//     toast.error("Vui lòng nhập email!");
//     return;
//   }

//   const users = JSON.parse(localStorage.getItem("users") || "[]");
//   const index = users.findIndex((u: any) => u.email === email);

//   if (index === -1) {
//     toast.error("Email không tồn tại!");
//     return;
//   }

//   if (!newPassword) {
//     toast.error("Vui lòng nhập mật khẩu mới!");
//     return;
//   }

//   users[index].password = newPassword;
//   localStorage.setItem("users", JSON.stringify(users));

//   toast.success("Đổi mật khẩu thành công!");
//   setIsForgot(false);
//   setNewPassword('');
// };


//   return (
//     <div className="p-8 bg-white shadow-xl rounded-2xl max-w-sm mx-auto mt-16 border border-indigo-100">
//       <h2 className="text-3xl font-extrabold mb-6 text-indigo-700 text-center">
//         Đăng nhập 🔑
//       </h2>

//       <input
//         className="w-full p-3 mb-4 border border-gray-300 rounded-lg"
//         placeholder="Email"
//         value={email}
//         onChange={e => setEmail(e.target.value)}
//       />

//       <input
//         className="w-full p-3 mb-6 border border-gray-300 rounded-lg"
//         type="password"
//         placeholder="Mật khẩu"
//         value={password}
//         onChange={e => setPassword(e.target.value)}
//       />
//       <button
//         onClick={() => setIsForgot(true)}
//         className="text-sm text-indigo-600 mb-4"
//       >
//         Quên mật khẩu?
//       </button>
//       {isForgot && (
//   <>
//     <input
//       className="w-full p-3 mb-4 border border-gray-300 rounded-lg"
//       type="password"
//       placeholder="Mật khẩu mới"
//       value={newPassword}
//       onChange={e => setNewPassword(e.target.value)}
//     />

//     <button
//       onClick={handleForgotPassword}
//       className="w-full p-3 bg-orange-500 text-white rounded-lg mb-4"
//     >
//       Xác nhận đổi mật khẩu
//     </button>
//   </>
// )}

//       <button
//         onClick={handleLogin}
//         className="w-full p-3 bg-indigo-600 text-white rounded-lg mb-3"
//       >
//         Đăng nhập
//       </button>

//       <button
//         onClick={onSwitchToRegister}
//         className="w-full p-3 bg-teal-500 text-white rounded-lg mb-4"
//       >
//         Đăng ký tài khoản
//       </button>

//       <button
//         onClick={onBack}
//         className="w-full p-3 text-gray-600 bg-gray-100 rounded-lg"
//       >
//         Quay lại trang chủ
//       </button>
//     </div>
//   );
// }
import { useState } from "react";
import { toast } from "sonner";

interface LoginProps {
  onBack: () => void;
  onSuccess: (user: any) => void;
  onSwitchToRegister: () => void;
}

export default function Login({
  onBack,
  onSuccess,
  onSwitchToRegister,
}: LoginProps) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isForgot, setIsForgot] = useState(false);
  const [newPassword, setNewPassword] = useState("");

  // ===== LOGIN =====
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

  // ===== FORGOT PASSWORD =====
  const handleForgotPassword = () => {
    if (!email) {
      toast.error("Vui lòng nhập email!");
      return;
    }

    if (!newPassword) {
      toast.error("Vui lòng nhập mật khẩu mới!");
      return;
    }

    const users = JSON.parse(localStorage.getItem("users") || "[]");
    const index = users.findIndex((u: any) => u.email === email);

    if (index === -1) {
      toast.error("Email không tồn tại!");
      return;
    }

    users[index].password = newPassword;
    localStorage.setItem("users", JSON.stringify(users));

    toast.success("Đổi mật khẩu thành công!");
    setIsForgot(false);
    setNewPassword("");
    setPassword("");
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-indigo-100 to-purple-100">
      <div className="w-full max-w-sm bg-white rounded-3xl shadow-2xl p-8">
        <h2 className="text-3xl font-bold text-center text-indigo-700 mb-6">
          {isForgot ? "Quên mật khẩu 🔒" : "Đăng nhập 🔑"}
        </h2>

        {/* EMAIL */}
        <input
          className="w-full p-3 mb-4 border rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-400"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        {/* LOGIN FORM */}
        {!isForgot && (
          <>
            <input
              className="w-full p-3 mb-2 border rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-400"
              type="password"
              placeholder="Mật khẩu"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />

            <button
              onClick={() => setIsForgot(true)}
              className="text-sm text-indigo-600 mb-4 w-full text-right hover:underline"
            >
              Quên mật khẩu?
            </button>

            <button
              onClick={handleLogin}
              className="w-full p-3 bg-indigo-600 text-white rounded-xl font-semibold hover:bg-indigo-700 transition mb-4"
            >
              Đăng nhập
            </button>
          </>
        )}

        {/* FORGOT PASSWORD FORM */}
        {isForgot && (
          <>
            <input
              className="w-full p-3 mb-4 border rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-400"
              type="password"
              placeholder="Mật khẩu mới"
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
            />

            <button
              onClick={handleForgotPassword}
              className="w-full p-3 bg-orange-500 text-white rounded-xl font-semibold hover:bg-orange-600 transition mb-3"
            >
              Xác nhận đổi mật khẩu
            </button>

            <button
              onClick={() => setIsForgot(false)}
              className="text-sm text-gray-500 hover:underline block mx-auto"
            >
              Quay lại đăng nhập
            </button>
          </>
        )}

        {/* OTHER ACTIONS */}
        <div className="mt-6 space-y-3">
          <button
            onClick={onSwitchToRegister}
            className="w-full p-3 bg-teal-500 text-white rounded-xl font-semibold hover:bg-teal-600 transition"
          >
            Đăng ký tài khoản
          </button>

          <button
            onClick={onBack}
            className="w-full p-3 bg-gray-100 text-gray-600 rounded-xl hover:bg-gray-200 transition"
          >
            Quay lại trang chủ
          </button>
        </div>
      </div>
    </div>
  );
}
