import { useState, useRef, useEffect } from 'react';
import { Mic, Square, Play, Pause, Download, Trash2 } from 'lucide-react';

export const AudioRecorder = () => {
  const [isRecording, setIsRecording] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [audioUrl, setAudioUrl] = useState<string | null>(null);
  const [recordingTime, setRecordingTime] = useState(0);
  const [audioLevel, setAudioLevel] = useState(0);

  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const audioChunksRef = useRef<Blob[]>([]);
  const timerRef = useRef<number | null>(null);
  const audioContextRef = useRef<AudioContext | null>(null);
  const analyserRef = useRef<AnalyserNode | null>(null);
  const animationRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
      if (animationRef.current) cancelAnimationFrame(animationRef.current);
      if (audioContextRef.current) audioContextRef.current.close();
    };
  }, []);

  const startRecording = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });

      audioContextRef.current = new AudioContext();
      const source = audioContextRef.current.createMediaStreamSource(stream);
      analyserRef.current = audioContextRef.current.createAnalyser();
      analyserRef.current.fftSize = 256;
      source.connect(analyserRef.current);

      const visualize = () => {
        if (!analyserRef.current) return;

        const dataArray = new Uint8Array(analyserRef.current.frequencyBinCount);
        analyserRef.current.getByteFrequencyData(dataArray);

        const average = dataArray.reduce((a, b) => a + b) / dataArray.length;
        setAudioLevel(average / 255 * 100);

        animationRef.current = requestAnimationFrame(visualize);
      };
      visualize();

      const mediaRecorder = new MediaRecorder(stream);
      mediaRecorderRef.current = mediaRecorder;
      audioChunksRef.current = [];

      mediaRecorder.ondataavailable = (event) => {
        if (event.data.size > 0) {
          audioChunksRef.current.push(event.data);
        }
      };

      mediaRecorder.onstop = () => {
        const audioBlob = new Blob(audioChunksRef.current, { type: 'audio/webm' });
        const url = URL.createObjectURL(audioBlob);
        setAudioUrl(url);
        stream.getTracks().forEach(track => track.stop());
        if (animationRef.current) cancelAnimationFrame(animationRef.current);
        if (audioContextRef.current) audioContextRef.current.close();
      };

      mediaRecorder.start();
      setIsRecording(true);
      setRecordingTime(0);

      timerRef.current = window.setInterval(() => {
        setRecordingTime(prev => prev + 1);
      }, 1000);
    } catch (error) {
      console.error('Erreur d\'accès au microphone:', error);
      alert('Impossible d\'accéder au microphone. Vérifiez les permissions.');
    }
  };

  const pauseRecording = () => {
    if (mediaRecorderRef.current && isRecording) {
      if (isPaused) {
        mediaRecorderRef.current.resume();
        if (timerRef.current === null) {
          timerRef.current = window.setInterval(() => {
            setRecordingTime(prev => prev + 1);
          }, 1000);
        }
      } else {
        mediaRecorderRef.current.pause();
        if (timerRef.current) {
          clearInterval(timerRef.current);
          timerRef.current = null;
        }
      }
      setIsPaused(!isPaused);
    }
  };

  const stopRecording = () => {
    if (mediaRecorderRef.current && isRecording) {
      mediaRecorderRef.current.stop();
      setIsRecording(false);
      setIsPaused(false);
      if (timerRef.current) {
        clearInterval(timerRef.current);
        timerRef.current = null;
      }
    }
  };

  const downloadAudio = () => {
    if (!audioUrl) return;
    const a = document.createElement('a');
    a.href = audioUrl;
    a.download = `enregistrement_${Date.now()}.webm`;
    a.click();
  };

  const deleteRecording = () => {
    setAudioUrl(null);
    setRecordingTime(0);
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <div className="bg-white rounded-2xl shadow-xl p-8 border border-magenta/20">
      <div className="flex items-center space-x-3 mb-6">
        <div className="w-12 h-12 rounded-full bg-gradient-to-br from-violet to-magenta flex items-center justify-center">
          <Mic className="w-6 h-6 text-white" />
        </div>
        <div>
          <h3 className="text-2xl font-bold bg-gradient-to-r from-violet to-magenta bg-clip-text text-transparent">
            Enregistrement Audio
          </h3>
          <p className="text-sm text-gray-600">Enregistrez votre voix en temps réel</p>
        </div>
      </div>

      <div className="space-y-6">
        {isRecording && (
          <div className="space-y-4">
            <div className="text-center">
              <div className="text-4xl font-bold text-magenta mb-2">
                {formatTime(recordingTime)}
              </div>
              <div className="text-sm text-gray-600">
                {isPaused ? 'En pause' : 'Enregistrement en cours...'}
              </div>
            </div>

            <div className="relative h-20 bg-gradient-to-br from-violet/10 to-magenta/10 rounded-xl overflow-hidden">
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="flex space-x-1 items-end h-full py-4">
                  {[...Array(20)].map((_, i) => (
                    <div
                      key={i}
                      className="w-2 bg-gradient-to-t from-violet to-magenta rounded-full transition-all duration-100"
                      style={{
                        height: `${Math.max(10, audioLevel * (0.8 + Math.random() * 0.4))}%`,
                        opacity: isPaused ? 0.3 : 1,
                      }}
                    />
                  ))}
                </div>
              </div>
            </div>

            <div className="flex space-x-3">
              <button
                onClick={pauseRecording}
                className="flex-1 px-6 py-3 rounded-full bg-white border-2 border-violet text-violet font-bold hover:bg-violet/10 transition-all flex items-center justify-center"
              >
                {isPaused ? (
                  <>
                    <Play className="w-5 h-5 mr-2" />
                    Reprendre
                  </>
                ) : (
                  <>
                    <Pause className="w-5 h-5 mr-2" />
                    Pause
                  </>
                )}
              </button>
              <button
                onClick={stopRecording}
                className="flex-1 px-6 py-3 rounded-full bg-gradient-to-r from-violet to-magenta text-white font-bold hover:shadow-lg transform hover:scale-105 transition-all flex items-center justify-center"
              >
                <Square className="w-5 h-5 mr-2" />
                Arrêter
              </button>
            </div>
          </div>
        )}

        {!isRecording && !audioUrl && (
          <div className="text-center py-8">
            <div className="w-24 h-24 rounded-full bg-gradient-to-br from-violet/20 to-magenta/20 flex items-center justify-center mx-auto mb-6">
              <Mic className="w-12 h-12 text-magenta" />
            </div>
            <button
              onClick={startRecording}
              className="px-8 py-4 rounded-full bg-gradient-to-r from-violet to-magenta text-white font-bold text-lg hover:shadow-lg transform hover:scale-105 transition-all flex items-center mx-auto"
            >
              <Mic className="w-6 h-6 mr-2" />
              Commencer l'enregistrement
            </button>
            <p className="text-sm text-gray-600 mt-4">
              Cliquez pour autoriser l'accès au microphone
            </p>
          </div>
        )}

        {audioUrl && !isRecording && (
          <div className="space-y-4">
            <div className="p-4 bg-green-50 border border-green-200 rounded-xl text-center">
              <p className="text-green-700 font-medium mb-2">
                Enregistrement terminé !
              </p>
              <p className="text-sm text-gray-600">
                Durée : {formatTime(recordingTime)}
              </p>
            </div>

            <audio controls className="w-full">
              <source src={audioUrl} type="audio/webm" />
            </audio>

            <div className="flex space-x-3">
              <button
                onClick={downloadAudio}
                className="flex-1 px-6 py-3 rounded-full bg-gradient-to-r from-violet to-magenta text-white font-bold hover:shadow-lg transform hover:scale-105 transition-all flex items-center justify-center"
              >
                <Download className="w-5 h-5 mr-2" />
                Télécharger
              </button>
              <button
                onClick={deleteRecording}
                className="px-6 py-3 rounded-full bg-white border-2 border-red-500 text-red-500 font-bold hover:bg-red-50 transition-all flex items-center justify-center"
              >
                <Trash2 className="w-5 h-5" />
              </button>
            </div>

            <button
              onClick={() => {
                deleteRecording();
                startRecording();
              }}
              className="w-full px-6 py-3 rounded-full border-2 border-violet text-violet font-medium hover:bg-violet/10 transition-all"
            >
              Nouvel enregistrement
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
