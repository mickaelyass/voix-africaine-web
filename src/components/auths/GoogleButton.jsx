export default function GoogleButton() {
  const handleGoogleLogin = () => {
    // Redirige vers le backend pour l'authentification Google OAuth
    const apiUrl = process.env.REACT_APP_API_URL || 'https://voix-africaine-api.onrender.com';
    window.location.href = `${apiUrl}/auth/google/login`;
  };
  return (
    <button
      onClick={handleGoogleLogin}
      className="w-full py-3 mt-4 btn-outline-gold text-gold-600 font-bold text-sm rounded-transition opacity-80 hover:opacity-100 transition-opacity"
      aria-label="Connexion avec Google"
    >
      <svg
        className="h-5 w-5 mr-2"
        viewBox="0 0 24 24"
        fill="currentColor"
        aria-hidden="true"
      >
        <path d="M22.31 15.07l-7.17 7.17a5.995 5.995 0 0 1-8.47-8.47l7.17-7.17a5.987 5.987 0 0 1 8.46 8.46l-7.17 7.17a2.986 2.986 0 0 1-4.24-4.24l-1.22-1.22a2.996 2.996 0 0 1 0-4.24l1.22-1.22a2.991 2.991 0 0 1 4.24 4.23l1.22 1.22c0 .79-.16 1.57-.44 2.33zm-14.42 2.3c-.27 0-.52-.11-.71-.3l2.06-2.06a7.969 7.969 0 0 1 0-11.26l-2.06 2.06a7.988 7.988 0 0 1 11.26 0c.27 0 .52.11.71.3l-2.06 2.06a7.97 7.97 0 0 1-11.26 0zM7.55 9.54a2.66 2.66 0 0 1 1.41-.52l2.45 1.45a2.66 2.66 0 0 1-.52 3.06l-2.45 1.45a2.66 2.66 0 0 1-3.06-.52l1.45-2.45zM2.19 4L1 2.88a1.28 1.28 0 0 1 1.75-.08l1.1 1.1a1.28 1.28 0 0 1-.09 1.81l-1.1 1.1a1.28 1.28 0 0 1-1.75-.08L2.19 4H2.19zM5.18 4.06a1.03 1.03 0 0 1 .31.01l.18.12a1.03 1.03 0 0 1-.05.99l-.18.12a1.03 1.03 0 0 1-.83-.62l-.18-.12a1.03 1.03 0 0 1 .05-.99l.18-.12zM9.86 4a1.29 1.29 0 0 1 1.76.08l1.1 1.1a1.29 1.29 0 0 1-.09 1.81l-1.1 1.1a1.29 1.29 0 0 1-1.75-.08L9.86 4H9.86zM14.1 4a1.03 1.03 0 0 1 .31.01l.18.12a1.03 1.03 0 0 1-.05.99l-.18.12a1.03 1.03 0 0 1-.83-.62l-.18-.12a1.03 1.03 0 0 1 .05-.99l.18-.12zM16.75 4a1.29 1.29 0 0 1 1.76.08l1.1 1.1a1.29 1.29 0 0 1-.09 1.81l-1.1 1.1a1.29 1.29 0 0 1-1.75-.08L16.75 4H16.75zM1 1l11.9 0 0 20a1 1 0 0 0 1 1h4a1 1 0 0 0 1-1l0-20a1 1 0 0 0-1-1H7.7L5.06 2H2a1 1 0 0 0-1 1v1zm22.02 16.01a7.98 7.98 0 0 1-2.19 5.06l-1.22 1.22a5.99 5.99 0 0 1-8.48 8.48l1.22-1.22a7.984 7.984 0 0 1 5.06-2.19l-1.22 1.22a5.987 5.987 0 0 1-8.48 8.48l1.22-1.22a7.974 7.974 0 0 1 2.19-5.06l1.22 1.22a5.993 5.993 0 0 1 8.48 8.48l-1.22 1.22a7.97 7.97 0 0 1-5.06 2.19l1.22-1.22a7.982 7.982 0 0 1-5.06-2.19z" />
      </svg>
      Connexion Google
    </button>
  );
}