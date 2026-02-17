import './style.css';

const app = document.getElementById('app');

if (app) {
  app.innerHTML = `
    <div class="min-h-screen bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center">
      <div class="bg-white rounded-lg shadow-2xl p-8 max-w-md">
        <h1 class="text-4xl font-bold text-gray-800 mb-4">
          Electron + TypeScript + Tailwind
        </h1>
        <p class="text-gray-600 mb-6">
          Your app is ready with auto-update support!
        </p>
        <button class="bg-blue-500 hover:bg-blue-600 text-white font-semibold py-2 px-4 rounded transition duration-200">
          Get Started
        </button>
      </div>
    </div>
  `;
}
