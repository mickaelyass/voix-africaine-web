import { useEffect, useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import LoginForm from '../components/auths/LoginForm';
import AuthLayout from '../components/layout/AuthLayout';

export default function LoginPage() {
  const { user, loading, login: contextLogin } = useAuth();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const [initDone, setInitDone] = useState(false);

  // ==========================================
  // GESTION DU TOKEN GOOGLE OAUTH (callback depuis le backend)
  // ==========================================
  useEffect(() => {
    if (initDone) return;

    const token = searchParams.get('token');
    const email = searchParams.get('email');
    const name = searchParams.get('name');

    if (token) {
      // Stocker le JWT dans localStorage
      localStorage.setItem('access_token', token);

      // Nettoyer l'URL (supprimer les paramètres)
      window.history.replaceState({}, document.title, window.location.pathname);

      // Récupérer les infos utilisateur via le backend
      const loadUser = async () => {
        try {
          const response = await fetch(`${process.env.REACT_APP_API_URL || 'https://voix-africaine.onrender.com'}/auth/me`, {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          });

          if (response.ok) {
            const userData = await response.json();
            // On ne peut pas appeler setUser depuis ici directement,
            // mais le AuthContext va recharger la session au prochain render
            setInitDone(true);
            navigate('/dashboard', { replace: true });
          } else {
            localStorage.removeItem('access_token');
            setInitDone(true);
          }
        } catch (err) {
          console.error('Erreur chargement utilisateur Google:', err);
          localStorage.removeItem('access_token');
          setInitDone(true);
        }
      };

      loadUser();
      return;
    }

    // Pas de token Google : initialisation normale
    setInitDone(true);
  }, [searchParams, initDone, navigate]);

  // Redirection automatique si déjà connecté
  useEffect(() => {
    if (!initDone) return;
    if (!loading && user) navigate('/dashboard', { replace: true });
  }, [user, loading, navigate, initDone]);

  if (!initDone || (loading && !user)) {
    return <div className="min-h-screen flex items-center justify-center bg-sand-50 text-ink-700">Chargement...</div>;
  }

  if (user) {
    return <div className="min-h-screen flex items-center justify-center bg-sand-50 text-ink-700">Redirection...</div>;
  }

  return (
    <AuthLayout
      title="Bon retour parmi les voix"
      subtitle="Connectez-vous pour reprendre votre ecoute. Pas encore de compte ?"
      switchTo="/register" switchLabel="Creez-en un."
      sideTitle="Chaque soir, une nouvelle histoire vous attend."
      sideText="Reprenez vos livres la ou vous les avez laisses, commentez les passages qui vous touchent et suivez les chapitres valides par nos administrateurs."
    >
      <LoginForm />
    </AuthLayout>
  );
}
