// import { signIn, auth, providerMap } from "../../../actions/signin-auth/auth"
// import { redirect } from "next/navigation"
// import { AuthError } from "next-auth"
// import Input from "../form/input/InputField"
// import Label from "../form/Label"
// import Button from "../ui/button/Button"
// import Link from "next/link"
// import { ChevronLeftIcon } from "lucide-react"

// const SIGNIN_ERROR_URL = "/error"


// export default function SignInPage(
//     props: {
//         searchParams: { callbackUrl: string | undefined }
//     }
// ) {

//     return (
//         <div className="flex flex-col lg:w-1/2 w-full items-center justify-center">

//             <div className="w-full max-w-lg sm:pt-10 mx-auto mb-5">
//                 <Link
//                     href="/"
//                     className="inline-flex items-center text-sm text-gray-500 transition-colors hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-300"
//                 >
//                     <ChevronLeftIcon />
//                     Page precedente
//                 </Link>
//             </div>

//             <div className="flex flex-col justify-center items-center flex-1 w-full max-w-md mx-auto mb-10">
//                 <div>
//                     <div className="mb-5 sm:mb-8">
//                         <h1 className="mb-2 font-semibold text-gray-800 text-title-sm dark:text-white/90 sm:text-title-md">
//                             Connexion
//                         </h1>
//                         <p className="text-sm text-gray-500 dark:text-gray-400">
//                             Entrer votre email et mot de passe pour vous connecter à votre compte.
//                         </p>
//                     </div>
//                     <div>
//                         <div className="relative py-3 sm:pb-1">
//                             <div className="absolute inset-0 flex items-center">
//                                 <div className="w-full border-t border-gray-200 dark:border-gray-800"></div>
//                             </div>
//                         </div>

//                         <form
//                             action={async (formData) => {
//                                 "use server"
//                                 try {
//                                     await signIn("credentials", formData)
//                                 } catch (error) {
//                                     if (error instanceof AuthError) {
//                                         return redirect(`${SIGNIN_ERROR_URL}?error=${error.type}`)
//                                     }
//                                     throw error
//                                 }
//                             }}
//                         >
//                             <div className="space-y-6">
//                                 <div>
//                                     <Label>
//                                         Email <span className="text-error-500">*</span>{" "}
//                                     </Label>
//                                     <Input
//                                         type="email"
//                                         name="user_email"
//                                         placeholder="Enter your email"

//                                     />
//                                 </div>
//                                 <div>
//                                     <Label>
//                                         Password <span className="text-error-500">*</span>{" "}
//                                     </Label>
//                                     <div className="relative">
//                                         <Input
//                                             type="password"
//                                             placeholder="Enter your password"
//                                             name="user_password"

//                                         />
//                                     </div>
//                                 </div>

//                                 <div>

//                                     <Button className="w-full" size="sm">
//                                         Sign in
//                                     </Button>

//                                 </div>
//                             </div>
//                         </form>

//                         {Object.values(providerMap).map((provider) => (
//                             <form
//                                 key={provider.id}
//                                 action={async () => {
//                                     "use server"
//                                     try {
//                                         await signIn(provider.id, {
//                                             redirectTo: props.searchParams?.callbackUrl ?? "",
//                                         })
//                                     } catch (error) {
//                                         // Signin can fail for a number of reasons, such as the user
//                                         // not existing, or the user not having the correct role.
//                                         // In some cases, you may want to redirect to a custom error
//                                         if (error instanceof AuthError) {
//                                             return redirect(`${SIGNIN_ERROR_URL}?error=${error.type}`)
//                                         }

//                                         // Otherwise if a redirects happens Next.js can handle it
//                                         // so you can just re-thrown the error and let Next.js handle it.
//                                         // Docs:
//                                         // https://nextjs.org/docs/app/api-reference/functions/redirect#server-component
//                                         throw error
//                                     }
//                                 }}
//                             >
//                                 <button type="submit">
//                                     <span>Sign in with {provider.name}</span>
//                                 </button>
//                             </form>
//                         ))}

//                         <div className="mt-5">
//                             <p className="text-sm font-normal text-center text-gray-700 dark:text-gray-400 sm:text-start">
//                                 Don&apos;t have an account? {""}
//                                 <Link
//                                     href="/signup"
//                                     className="text-brand-500 hover:text-brand-600 dark:text-brand-400"
//                                 >
//                                     Sign Up
//                                 </Link>
//                             </p>
//                         </div>
//                     </div>
//                 </div>
//             </div>
//         </div>
//     )
// }


