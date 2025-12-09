import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Mic, Brain, FileText, ArrowRight, Sparkles, AlertCircle } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { VideoToAudioConverter } from '../components/VideoToAudioConverter';
import { AudioRecorder } from '../components/AudioRecorder';

export const Home = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const { signIn, signUp } = useAuth();
  const navigate = useNavigate();

  const handleDemoLogin = async () => {
    setLoading(true);
    setError('');
    try {
      const demoEmail = 'demo@voiceai.com';
      const demoPassword = 'demo123456';

      const { error: signInError } = await signIn(demoEmail, demoPassword);

      if (signInError) {
        const { error: signUpError } = await signUp(demoEmail, demoPassword, 'Utilisateur Démo');
        if (signUpError) {
          setError('Impossible de créer le compte démo. Veuillez réessayer.');
          return;
        }
      }

      navigate('/dashboard');
    } catch (err) {
      console.error('Erreur démo:', err);
      setError('Une erreur est survenue. Veuillez réessayer.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen pt-16">
      <section className="relative overflow-hidden bg-gradient-to-br from-turquoise via-aqua to-lavender py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl md:text-6xl font-bold text-white mb-6 drop-shadow-lg">
            Éclaire tes mots, libère le sens
          </h1>
          <p className="text-xl md:text-2xl text-white/90 mb-8 max-w-3xl mx-auto">
            Transformez vos contenus audio et vidéo en insights précieux grâce à l'intelligence artificielle
          </p>
          <div className="flex flex-col items-center justify-center gap-4">
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                to="/login"
                className="inline-flex items-center px-8 py-4 rounded-full bg-white text-violet font-bold text-lg hover:shadow-2xl transform hover:scale-105 transition-all"
              >
                Commencer maintenant
                <ArrowRight className="ml-2 w-5 h-5" />
              </Link>
              <button
                onClick={handleDemoLogin}
                disabled={loading}
                className="inline-flex items-center px-8 py-4 rounded-full bg-violet/20 backdrop-blur-sm text-white font-bold text-lg hover:bg-violet/30 hover:shadow-2xl transform hover:scale-105 transition-all border-2 border-white/50 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <Sparkles className="mr-2 w-5 h-5" />
                {loading ? 'Chargement...' : 'Essayer la démo'}
              </button>
            </div>
            {error && (
              <div className="mt-4 p-4 rounded-lg bg-red-500/90 backdrop-blur-sm border border-red-300 flex items-center space-x-2 max-w-md">
                <AlertCircle className="w-5 h-5 text-white flex-shrink-0" />
                <p className="text-white text-sm font-medium">{error}</p>
              </div>
            )}
          </div>
        </div>
      </section>

      <section className="py-20 bg-gradient-to-br from-aqua/30 via-white to-lavender/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-4 bg-gradient-to-r from-turquoise to-magenta bg-clip-text text-transparent">
              Outils Gratuits
            </h2>
            <p className="text-xl text-gray-700">
              Utilisez nos outils immédiatement, sans inscription
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            <VideoToAudioConverter />
            <AudioRecorder />
          </div>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-center mb-16 bg-gradient-to-r from-violet to-magenta bg-clip-text text-transparent">
            Nos Solutions IA
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="group p-8 rounded-2xl bg-gradient-to-br from-turquoise/10 to-aqua/10 hover:shadow-xl transition-all border border-turquoise/20 hover:scale-105">
              <div className="w-16 h-16 rounded-full bg-gradient-to-br from-turquoise to-aqua flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <Mic className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-2xl font-bold mb-4 text-violet">Transcription</h3>
              <p className="text-gray-600 leading-relaxed">
                Convertissez vos fichiers audio et vidéo en texte avec une précision exceptionnelle grâce au modèle Whisper.
              </p>
            </div>

            <div className="group p-8 rounded-2xl bg-gradient-to-br from-lavender/10 to-violet/10 hover:shadow-xl transition-all border border-lavender/20 hover:scale-105">
              <div className="w-16 h-16 rounded-full bg-gradient-to-br from-lavender to-violet flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <Brain className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-2xl font-bold mb-4 text-violet">Analyse Sémantique</h3>
              <p className="text-gray-600 leading-relaxed">
                Explorez les significations profondes de vos textes avec l'analyse sémantique avancée d'Ollama3.
              </p>
            </div>

            <div className="group p-8 rounded-2xl bg-gradient-to-br from-violet/10 to-magenta/10 hover:shadow-xl transition-all border border-magenta/20 hover:scale-105">
              <div className="w-16 h-16 rounded-full bg-gradient-to-br from-violet to-magenta flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <FileText className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-2xl font-bold mb-4 text-violet">Résumé Intelligent</h3>
              <p className="text-gray-600 leading-relaxed">
                Obtenez des résumés concis et pertinents de vos contenus grâce à la puissance d'OpenAI.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-gradient-to-br from-lavender/20 to-violet/20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold mb-8 text-violet">
            Prêt à transformer vos contenus ?
          </h2>
          <p className="text-xl text-gray-700 mb-8">
            Rejoignez-nous et découvrez la puissance de l'IA pour vos analyses
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              to="/login"
              className="inline-flex items-center px-8 py-4 rounded-full bg-gradient-to-r from-turquoise to-magenta text-white font-bold text-lg hover:shadow-2xl transform hover:scale-105 transition-all"
            >
              Créer un compte
              <ArrowRight className="ml-2 w-5 h-5" />
            </Link>
            <button
              onClick={handleDemoLogin}
              disabled={loading}
              className="inline-flex items-center px-8 py-4 rounded-full bg-white border-2 border-violet text-violet font-bold text-lg hover:bg-violet hover:text-white hover:shadow-2xl transform hover:scale-105 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <Sparkles className="mr-2 w-5 h-5" />
              {loading ? 'Chargement...' : 'Essayer maintenant'}
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};
