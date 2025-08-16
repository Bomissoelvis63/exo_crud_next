import React from 'react'
import Link from "next/link"
import Image from 'next/image';

function CustumInputText() {
  return (<div className="mb-4">
    <label htmlFor="username" className="block text-gray-700 text-sm font-medium mb-1">
      Nom d&rsquo;utilisateur
    </label>
    <input id="username" type="text" placeholder="Libellé champ" className="w-full px-4 py-2 border border-gray-300 rounded-lg text-sm placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500" />
  </div>);
}

function CustumInputPassword() {
  return (<div className="mb-4">
    <label htmlFor="password" className="block text-gray-700 text-sm font-medium mb-1">
      Mot de passe
    </label>
    <input id="password" type="password" placeholder="Mot de passe" className="w-full px-4 py-2 border border-gray-300 rounded-lg text-sm placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500" />
  </div>);
}

function SignInForm() {
  return (<div className="flex flex-col gap-10  max-w-md mx-8 p-4">
    {
      /* Bloc supérieur : logo et titre */
    }
    <div className="flex flex-row items-center">
      <Image src="assets/logo.png" alt="Logo" className='w-20' />
      <h1 className="text-2xl font-bold text-gray-500 ml-4">IC-STAGE</h1>
    </div>
    {
      /* Bloc gauche : titre et sous-titre */
    }
    <div className="rounded-lg max-w-md">
      <h2 className="text-2xl font-semibold text-gray-600 mb-4">Connexion</h2>
      <p className="text-gray-400 mb-6">Créez votre profil, suivez les étapes de votre stage et accédez à des ressources de formation.</p>
    </div>

    {
      /* Bloc droit : formulaire */
    }
    <form className="flex flex-col gap-2 max-w-md w-full">
      <CustumInputText />
      <CustumInputPassword />
      {
        /* lien mot de passe oublié */
      }
      <div className="text-right mb-4">
        <Link href="#" className="text-blue-600 hover:underline">Mot de passe oublié ?</Link>
      </div>

      
      <Link href="/dashboard" className="text-blue-600 hover:text-blue-800">
        <button type="submit" className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition duration-200">
          Se connecter
        </button>
      </Link>
    </form>
  </div>);
}


function Page() {
  return (<>
    {/* <HeaderComponent /> */}
    {/* icon and labelle return prev page */}
    <div className="container flex items-center mt-10">
      <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 inline-block mr-2 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
      </svg>
      <Link href="/" className="hover:underline">
        Revenire
      </Link>
    </div>
    <main className="container min-h-[calc(100vh-100px)] flex items-center justify-center">


      <div className="flex flex-row items-center justify-center gap-10">
        <SignInForm></SignInForm>
        {/* section image */}
        <div className="w-full md:w-1/2 flex justify-center p-4 bg-gray-100 rounded-lg shadow-md">
          <Image
            src={"assets/singinformpicture.jpg"}
            alt={"Illustration de connexion"}
            className="w-full  h-auto object-contain"
          />
        </div>
      </div>

      {/* Footer section */}
      <footer className="fixed bottom-0 left-0 w-full bg-gray-800 text-white text-center p-4">
        © 2025 IC-STAGE. Tous droits réservés.
      </footer>
      
    </main>
  </>
  )
}

export default Page
