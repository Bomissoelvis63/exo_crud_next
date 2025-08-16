"use client"

import { useSearchParams } from "next/navigation"

enum Error {
    Configuration = "Configuration",
    Credentials = "Credentials",
    CredentialsSignin = "CredentialsSignin",
    OAuth = "OAuth",
    Callback = "Callback",
    AccessDenied = "AccessDenied",
    Verification = "Verification",
}

const errorMap = {
    [Error.Configuration]: (
        <p>
            There was a problem when trying to authenticate. Please contact us if this
            error persists. Unique error code:{" "}
            <code className="rounded-sm bg-slate-100 p-1 text-xs">Configuration</code>
        </p>
    ),
    [Error.Credentials]: (
        <p>
            The credentials you provided are incorrect. Please try again or contact us
            if this error persists. Unique error code:{" "}
            <code className="rounded-sm bg-slate-100 p-1 text-xs">Credentials</code>
        </p>
    ),
    [Error.OAuth]: (
        <p>
            There was an issue with the OAuth provider. Please try again or contact us
            if this error persists. Unique error code:{" "}
            <code className="rounded-sm bg-slate-100 p-1 text-xs">OAuth</code>
        </p>
    ),
    [Error.Callback]: (
        <p>
            There was a problem with the callback from the authentication provider.
            Please try again or contact us if this error persists. Unique error code:{" "}
            <code className="rounded-sm bg-slate-100 p-1 text-xs">Callback</code>
        </p>
    ),
    [Error.AccessDenied]: (
        <p>
            Access denied. You do not have permission to access this resource. Unique
            error code:{" "}
            <code className="rounded-sm bg-slate-100 p-1 text-xs">AccessDenied</code>
        </p>
    ),
    [Error.Verification]: (
        <p>
            There was an issue with the verification process. Please try again or
            contact us if this error persists. Unique error code:{" "}
            <code className="rounded-sm bg-slate-100 p-1 text-xs">Verification</code>
        </p>
    ),
    [Error.CredentialsSignin]: (
        <p>
            Sign-in failed. Please check your credentials and try again. Unique error
            code:{" "}
            <code className="rounded-sm bg-slate-100 p-1 text-xs">CredentialsSignin</code>
        </p>
    ),

}

export default function AuthErrorPage() {
    const search = useSearchParams()
    const error = search?.get("error") as Error

    return (
        <div className="flex h-screen w-full flex-col items-center justify-center">
            <a
                href="/auth/signin"
                className="block max-w-sm rounded-lg border border-gray-200 bg-white p-6 text-center shadow hover:bg-gray-100 dark:border-gray-700 dark:bg-gray-800 dark:hover:bg-gray-700"
            >
                <h5 className="mb-2 flex flex-row items-center justify-center gap-2 text-xl font-bold tracking-tight text-gray-900 dark:text-white">
                    Something went wrong
                </h5>
                <div className="font-normal text-gray-700 dark:text-gray-400">
                    {errorMap[error] || "Please contact us if this error persists."}
                </div>
            </a>
            
        </div>
    )
}