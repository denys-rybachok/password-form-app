import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import FormButton from "../Buttons/FormButton";
import { schema } from "./schema";
import TextInput from "../FormComponents/TextInput";
import { useEffect } from "react";

const ResetPasswordForm = () => {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting, isValid },
    trigger,
    watch,
  } = useForm({
    resolver: zodResolver(schema),
    mode: "onChange",
  });

  const password = watch("password");
  const confirmPassword = watch("confirmPassword");

  useEffect(() => {
    if (confirmPassword) {
      trigger("confirmPassword");
    }
  }, [password, confirmPassword, trigger]);

  const onSubmit = (data: any) => {
    console.log("Password reset:", data);
  };

  return (
    <div
      style={{
        padding: 24,
        borderRadius: 12,
        background: "#fff",
        boxShadow: "0 4px 16px rgba(0,0,0,0.1)",
        margin: "40px auto",
      }}
    >
      <h3 style={{ textAlign: "center", marginBottom: 20 }}>
        Set New Password
      </h3>
      <form onSubmit={handleSubmit(onSubmit)}>
        <TextInput
          label="New Password *"
          isPassword
          {...register("password")}
          error={errors.password?.message?.toString()}
        />
        <TextInput
          label="Confirm Password *"
          isPassword
          {...register("confirmPassword")}
          error={errors.confirmPassword?.message?.toString()}
        />
        <FormButton isSubmitting={isSubmitting} isValid={isValid}>
          Reset Password
        </FormButton>
      </form>
    </div>
  );
};

export default ResetPasswordForm;
