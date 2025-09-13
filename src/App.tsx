function App() {
    return (
        <div className="min-h-screen bg-gray-100 flex items-center justify-center">
            <div className="bg-white p-8 rounded-lg shadow-md max-w-md w-full">
                <h1 className="text-3xl font-bold text-gray-800 mb-4 text-center">
                    ¡Hola React + TypeScript + Tailwind!
                </h1>
                <p className="text-gray-600 text-center mb-6">
                    Tu proyecto está configurado correctamente
                </p>
                <button
                    className="w-full bg-blue-500 hover:bg-blue-600 text-white font-semibold py-2 px-4 rounded-md transition duration-300"
                    onClick={() => alert('¡Botón clickeado!')}
                >
                    Botón de prueba
                </button>
            </div>
        </div>
    )
}

export default App
