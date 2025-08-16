"use client";

import { signIn, useSession, signOut } from "next-auth/react";
import { useRouter } from "next/navigation";
import { useForm, FieldValues, SubmitHandler } from "react-hook-form";
import Input from "@/app/components/form/input/InputField";
import Label from "@/app/components/form/Label";
import Button from "@/app/components/ui/button/Button";
import Link from "next/link";
import { ChevronLeftIcon } from "lucide-react";

const SIGNIN_ERROR_URL = "/error";

export default function SignInPage() {
  const router = useRouter();

  // ✅ useSession avec required et callback
  // const { data: session, status } = useSession({
  //   required: true,
  //   onUnauthenticated() {
  //     router.push("/auth/signin"); // redirige si la session a expiré
  //   },
  // });

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm();

  const onSubmit: SubmitHandler<FieldValues> = async (data) => {
    const res = await signIn("credentials", {
      redirect: false,
      user_email: data.user_email,
      user_password: data.user_password,
    });

    if (res?.error) {
      router.push(`${SIGNIN_ERROR_URL}?error=${res.error}`);
    } else {
      router.push("/dashboard"); // redirection après connexion réussie
    }
  };

  return (
    <div className="flex flex-col lg:w-1/2 w-full items-center justify-center">
      <div className="w-full max-w-lg sm:pt-10 mx-auto mb-5">
        <Link
          href="/"
          className="inline-flex items-center text-sm text-gray-500 transition-colors hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-300"
        >
          <ChevronLeftIcon />
          Page précédente
        </Link>
      </div>

      <div className="flex flex-col justify-center items-center flex-1 w-full max-w-md mx-auto mb-10">
        <h1 className="mb-2 font-semibold text-gray-800 text-title-sm dark:text-white/90 sm:text-title-md">
          Connexion
        </h1>
        <p className="text-sm text-gray-500 dark:text-gray-400">
          Entrez votre email et mot de passe pour vous connecter à votre compte.
        </p>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6 mt-4">
          <div>
            <Label>Email <span className="text-error-500">*</span></Label>
            <input
              type="email"
              className="h-11 w-full rounded-lg border appearance-none px-4 py-2.5 text-sm shadow-theme-xs placeholder:text-gray-400 focus:outline-hidden focus:ring-3 dark:bg-gray-900 dark:text-white/90 dark:placeholder:text-white/30 dark:focus:border-brand-800"
              placeholder="Entrez votre email"
              {...register("user_email", { required: "L'email est requis" })}
            />
            {errors.user_email && <p className="text-error-500 text-sm"> {String(errors.user_email.message)}</p>}
          </div>

          <div>
            <Label>Mot de passe <span className="text-error-500">*</span></Label>
            <input
              type="password"
              className="h-11 w-full rounded-lg border appearance-none px-4 py-2.5 text-sm shadow-theme-xs placeholder:text-gray-400 focus:outline-hidden focus:ring-3 dark:bg-gray-900 dark:text-white/90 dark:placeholder:text-white/30 dark:focus:border-brand-800"
              placeholder="Entrez votre mot de passe"
              {...register("user_password", { required: "Le mot de passe est requis" })}
            />
            {errors.user_password && <p className="text-error-500 text-sm"> {String(errors.user_password.message)}</p>}
          </div>

          <Button type="submit" className="w-full mt-4" disabled={isSubmitting}>
            {isSubmitting ? "Connexion..." : "Se connecter"}
          </Button>
        </form>

        <p className="text-sm mt-5 text-center text-gray-700 dark:text-gray-400">
          Vous n’avez pas de compte ?{" "}
          <Link href="/auth/signup" className="text-brand-500 hover:text-brand-600 dark:text-brand-400">
            Inscrivez-vous
          </Link>
        </p>

        {/* {status === "authenticated" && (
          <div className="mt-4 text-center">
            <p>Connecté en tant que <strong>{session.user?.email}</strong></p>
            <Button onClick={() => signOut()}>Se déconnecter</Button>
          </div>
        )} */}
      </div>
    </div>
  );
}
