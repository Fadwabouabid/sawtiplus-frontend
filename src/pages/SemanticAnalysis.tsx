import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Brain, ArrowLeft, Loader2, Download } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { supabase } from '../lib/supabase';

export const SemanticAnalysis = () => {
  const [text, setText] = useState('');
  const [processing, setProcessing] = useState(false);
  const [result, setResult] = useState('');
  const navigate = useNavigate();
  const { user } = useAuth();

  // -------------------------------------------------------------
  // 🔥 API Django -> Llama3
  // -------------------------------------------------------------
  const handleAnalyze = async () => {
    if (!text.trim() || !user) return;

    setProcessing(true);
    setResult("");

    try {
      // 1) Enregistrer la session dans Supabase
      const session = await supabase
        .from("analysis_sessions")
        .insert([
          {
            user_id: user.id,
            session_type: "semantic_analysis",
            input_file_url: "text_input",
            status: "processing",
          },
        ])
        .select()
        .single();

      // 2) Appel réel vers ton API Django
      const response = await fetch("http://127.0.0.1:8000/api/analyze/", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text }),
      });

      const data = await response.json();

      if (!data.success) {
        setResult("Erreur : " + data.error);
        setProcessing(false);
        return;
      }

      // 3) Formatage JSON retourné par Llama3
      const formatted = JSON.stringify(data.analysis, null, 2);
      setResult(formatted);

      // 4) Mise à jour de la session Supabase
      if (session.data) {
        await supabase
          .from("analysis_sessions")
          .update({
            result: formatted,
            status: "completed",
          })
          .eq("id", session.data.id);
      }

      setProcessing(false);
    } catch (err) {
      console.error("Erreur API:", err);
      setResult("Erreur interne lors de l’appel à Llama3.");
      setProcessing(false);
    }
  };

  // -------------------------------------------------------------
  // Télécharger résultat
  // -------------------------------------------------------------
  const downloadAnalysis = () => {
    const blob = new Blob([result], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `analyse_semantique_${Date.now()}.txt`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="min-h-screen pt-16 bg-gradient-to-br from-lavender/20 via-violet/20 to-white">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12">

        {/* Bouton retour */}
        <button
          onClick={() => navigate("/dashboard")}
          className="flex items-center text-violet hover:text-magenta transition-colors mb-8 font-medium"
        >
          <ArrowLeft className="w-5 h-5 mr-2" />
          Retour au tableau de bord
        </button>

        {/* Bloc principal */}
        <div className="bg-white rounded-2xl shadow-xl p-8 mb-8">
          <div className="flex items-center space-x-4 mb-6">
            <div className="w-16 h-16 rounded-full bg-gradient-to-br from-lavender to-violet flex items-center justify-center">
              <Brain className="w-8 h-8 text-white" />
            </div>
            <div>
              <h1 className="text-3xl font-bold bg-gradient-to-r from-lavender to-violet bg-clip-text text-transparent">
                Analyse Sémantique
              </h1>
              <p className="text-gray-600 mt-1">Modèle : Llama3 (Ollama)</p>
            </div>
          </div>

          {/* Zone de texte */}
          <textarea
            rows={10}
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Tapez ou collez votre texte à analyser..."
            className="w-full px-4 py-3 rounded-xl border-2 border-gray-300 focus:ring-2 focus:ring-violet transition-all resize-none"
          />

          <div className="flex items-center justify-between mt-4">
            <p className="text-sm text-gray-600">
              {text.length} caractères • {text.split(" ").filter(Boolean).length} mots
            </p>

            <button
              onClick={handleAnalyze}
              disabled={processing || !text.trim()}
              className="px-6 py-3 rounded-full bg-gradient-to-r from-lavender to-violet text-white font-medium hover:shadow-lg transform hover:scale-105 transition-all disabled:opacity-50"
            >
              {processing ? (
                <span className="flex items-center">
                  <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                  Analyse en cours...
                </span>
              ) : (
                "Analyser le texte"
              )}
            </button>
          </div>
        </div>

        {/* Résultat */}
        {result && (
          <div className="bg-white rounded-2xl shadow-xl p-8 animate-fade-in">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold bg-gradient-to-r from-lavender to-violet bg-clip-text text-transparent">
                Résultat de l'analyse
              </h2>

              <button
                onClick={downloadAnalysis}
                className="flex items-center px-4 py-2 rounded-full bg-gradient-to-r from-lavender to-violet text-white font-medium hover:shadow-lg"
              >
                <Download className="w-4 h-4 mr-2" />
                Télécharger
              </button>
            </div>

            <div className="bg-gray-50 rounded-xl p-6 border border-gray-200">
              <pre className="whitespace-pre-wrap text-gray-800 leading-relaxed font-sans">
                {result}
              </pre>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
