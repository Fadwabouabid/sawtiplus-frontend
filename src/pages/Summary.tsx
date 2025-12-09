import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { FileText, ArrowLeft, Loader2, Download, Sparkles } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { supabase } from '../lib/supabase';

export const Summary = () => {
  const [text, setText] = useState('');
  const [summaryLength, setSummaryLength] =
    useState<'short' | 'medium' | 'long'>('medium');
  const [processing, setProcessing] = useState(false);
  const [result, setResult] = useState<any | null>(null);
  const navigate = useNavigate();
  const { user } = useAuth();

  // ============================================================
  // APPEL API Django : /semantic/api/
  // ============================================================

  const handleSummarize = async () => {
    if (!text.trim() || !user) return;

    setProcessing(true);

    try {
      await supabase.from('analysis_sessions').insert([
        {
          user_id: user.id,
          session_type: 'summary',
          input_file_url: 'text_input',
          status: 'processing',
        },
      ]);

      const formData = new FormData();
      formData.append('text', text);
      formData.append('length', summaryLength);

      const response = await fetch('http://localhost:8000/semantic/api/', {
        method: 'POST',
        body: formData,
      });

      if (!response.ok) {
        setResult({ error: "Erreur serveur lors de l'analyse." });
        setProcessing(false);
        return;
      }

      const data = await response.json();
      setResult(data.result); // objet JSON propre

    } catch (error) {
      console.error('Erreur Résumé IA:', error);
      setResult({ error: 'Erreur de connexion au serveur.' });
    }

    setProcessing(false);
  };

  // Télécharger sous forme de fichier
  const downloadSummary = () => {
    const blob = new Blob([JSON.stringify(result, null, 2)], {
      type: 'text/plain',
    });

    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `resume_${Date.now()}.txt`;
    a.click();
    URL.revokeObjectURL(url);
  };

  // ============================================================
  // UI
  // ============================================================

  return (
    <div className="min-h-screen pt-16 bg-gradient-to-br from-violet/20 via-magenta/20 to-white">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12">

        <button
          onClick={() => navigate('/dashboard')}
          className="flex items-center text-violet hover:text-magenta transition-colors mb-8 font-medium"
        >
          <ArrowLeft className="w-5 h-5 mr-2" />
          Retour au tableau de bord
        </button>

        <div className="bg-white rounded-2xl shadow-xl p-8 mb-8">

          {/* HEADER */}
          <div className="flex items-center space-x-4 mb-6">
            <div className="w-16 h-16 rounded-full bg-gradient-to-br from-violet to-magenta flex items-center justify-center">
              <FileText className="w-8 h-8 text-white" />
            </div>

            <div>
              <h1 className="text-3xl font-bold bg-gradient-to-r from-violet to-magenta bg-clip-text text-transparent">
                Résumé Intelligent
              </h1>
              <p className="text-gray-600 mt-1">Modèle: GPT-4o-mini (Django)</p>
            </div>
          </div>

          {/* DESCRIPTION */}
          <div className="bg-gradient-to-br from-violet/10 to-magenta/10 rounded-xl p-6 mb-6 border border-violet/20">
            <div className="flex items-start space-x-3">
              <Sparkles className="w-6 h-6 text-magenta flex-shrink-0 mt-1" />
              <div>
                <h3 className="font-bold text-lg mb-2 text-violet">Résumé IA multilingue</h3>
                <p className="text-gray-700 leading-relaxed">
                  Le modèle détecte automatiquement la langue du texte :
                  🇫🇷 Français • 🇹🇳 Darija • 🇸🇦 Arabe classique.
                </p>
              </div>
            </div>
          </div>

          {/* LONGUEUR */}
          <div className="mb-6">
            <label className="block text-sm font-medium text-gray-700 mb-3">
              Longueur du résumé
            </label>

            <div className="grid grid-cols-3 gap-4">
              {(['short', 'medium', 'long'] as const).map((length) => (
                <button
                  key={length}
                  onClick={() => setSummaryLength(length)}
                  className={`p-4 rounded-xl border-2 transition-all ${
                    summaryLength === length
                      ? 'border-violet bg-violet/10'
                      : 'border-gray-200 hover:border-violet/50'
                  }`}
                >
                  <div className="font-bold text-violet mb-1">
                    {length === 'short'
                      ? 'Court'
                      : length === 'medium'
                      ? 'Moyen'
                      : 'Long'}
                  </div>
                  <div className="text-sm text-gray-600">
                    {length === 'short'
                      ? '2-3 phrases'
                      : length === 'medium'
                      ? '1 paragraphe'
                      : 'Détaillé'}
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* TEXTAREA */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Texte à résumer
            </label>

            <textarea
              rows={10}
              value={text}
              onChange={(e) => setText(e.target.value)}
              placeholder="Collez ici le texte à résumer..."
              className="w-full px-4 py-3 rounded-xl border-2 border-gray-300 focus:ring-2 focus:ring-violet focus:border-transparent transition-all resize-none"
            />

            <div className="flex items-center justify-between mt-4">
              <p className="text-sm text-gray-600">
                {text.length} caractères • {text.split(' ').filter((w) => w).length} mots
              </p>

              <button
                onClick={handleSummarize}
                disabled={processing || !text.trim()}
                className="px-6 py-3 rounded-full bg-gradient-to-r from-violet to-magenta text-white font-medium hover:shadow-lg transform hover:scale-105 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {processing ? (
                  <span className="flex items-center">
                    <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                    Résumé en cours...
                  </span>
                ) : (
                  'Générer le résumé'
                )}
              </button>
            </div>
          </div>
        </div>

        {/* RESULT */}
        {result && (
          <div className="bg-white rounded-2xl shadow-xl p-8 animate-fade-in">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold bg-gradient-to-r from-violet to-magenta bg-clip-text text-transparent">
                Résultat du résumé
              </h2>

              <button
                onClick={downloadSummary}
                className="flex items-center px-4 py-2 rounded-full bg-gradient-to-r from-violet to-magenta text-white font-medium hover:shadow-lg transform hover:scale-105 transition-all"
              >
                <Download className="w-4 h-4 mr-2" />
                Télécharger
              </button>
            </div>

            <div className="bg-gray-50 rounded-xl p-6 border border-gray-200">
              <pre className="whitespace-pre-wrap text-gray-800 leading-relaxed font-sans">
                {JSON.stringify(result, null, 2)}
              </pre>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
