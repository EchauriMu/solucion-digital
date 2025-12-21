import React from 'react'

import { ForbiddenIcon } from '../icons'

function Page404() {
  return (
    <div className="flex flex-col items-center">
      <ForbiddenIcon className="w-12 h-12 mt-8 text-purple-200" aria-hidden="true" />
      <h1 className="text-6xl font-semibold text-gray-700 dark:text-gray-200">404</h1>
      <p className="text-gray-700 dark:text-gray-300">
<<<<<<< HEAD
        Página no encontrada. Revisa la dirección o{' '}
        <a className="text-purple-600 hover:underline dark:text-purple-300" href="../index.html">
          regresa
=======
        Página no encontrada. Verifica la dirección o{' '}
        <a className="text-purple-600 hover:underline dark:text-purple-300" href="../index.html">
          vuelve atrás
>>>>>>> e70a61756a9f4dad045d20d2df1bd0a828184dcb
        </a>
        .
      </p>
    </div>
  )
}

export default Page404
