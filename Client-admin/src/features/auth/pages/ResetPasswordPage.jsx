import { useCallback } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { useResetPassword } from "../hooks/useResetPassword";
import logo from "../../../assets/img/kinal_sports.png";

export const ResetPasswordPage = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const token = new URLSearchParams(location.search).get("token");

  const { register, handleSubmit, formState: { errors }, watch } = useForm();
  const { submit, status } = useResetPassword();

  const onSubmit = async (data) => {
    const res = await submit(token, data.password);
    if (res.status === "success") {
      setTimeout(() => navigate("/"), 2000);
    }
  };

  const displayMessage = status === "loading" ? "Procesando..." : "";

  return (
    <div className="flex flex-col justify-center items-center h-screen bg-gray-100 px-4">
      <img src={logo} alt="Kinal Sports" className="w-28 h-28 object-contain mb-4" />

      <div className="w-full max-w-md bg-white rounded-xl shadow p-6">
        <h2 className="text-xl font-semibold text-gray-800 mb-4">Restablecer Contraseña</h2>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Nueva Contraseña</label>
            <input
              type="password"
              className="w-full px-3 py-2 border rounded-lg"
              {...register("password", { required: "La contraseña es obligatoria", minLength: { value: 8, message: "Mínimo 8 caracteres" } })}
            />
            {errors.password && <p className="text-red-600 text-xs mt-1">{errors.password.message}</p>}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Confirmar Contraseña</label>
            <input
              type="password"
              className="w-full px-3 py-2 border rounded-lg"
              {...register("confirm", {
                required: "Confirma tu contraseña",
                validate: (val) => val === watch("password") || "Las contraseñas no coinciden",
              })}
            />
            {errors.confirm && <p className="text-red-600 text-xs mt-1">{errors.confirm.message}</p>}
          </div>

          <button type="submit" className="w-full bg-main-blue text-white py-2 rounded-lg" disabled={status === 'loading'}>
            {status === 'loading' ? 'Procesando...' : 'Restablecer Contraseña'}
          </button>
        </form>

        {displayMessage && <p className="text-center mt-3 text-gray-600">{displayMessage}</p>}
      </div>
    </div>
  );
};
