'use client';

import React, { useState, useRef, useEffect } from 'react';
import { Mic, Square, Trash2, RotateCcw, Volume2, AlertCircle } from 'lucide-react';

interface VoiceRecorderProps {
  initialAudioBase64?: string;
  initialDuration?: number;
  onAudioChange: (base64: string | undefined, durationSeconds: number) => void;
}

export default function VoiceRecorder({
  initialAudioBase64,
  initialDuration = 0,
  onAudioChange,
}: VoiceRecorderProps) {
  const [isRecording, setIsRecording] = useState(false);
  const [recordingDuration, setRecordingDuration] = useState(0);
  const [audioUrl, setAudioUrl] = useState<string | null>(initialAudioBase64 || null);
  const [audioDuration, setAudioDuration] = useState<number>(initialDuration);
  const [permissionError, setPermissionError] = useState<string | null>(null);

  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const audioChunksRef = useRef<Blob[]>([]);
  const timerIntervalRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    if (initialAudioBase64) {
      const timer = setTimeout(() => {
        setAudioUrl(initialAudioBase64);
        setAudioDuration(initialDuration);
      }, 0);
      return () => clearTimeout(timer);
    }
  }, [initialAudioBase64, initialDuration]);

  useEffect(() => {
    return () => {
      if (timerIntervalRef.current) clearInterval(timerIntervalRef.current);
      if (mediaRecorderRef.current && mediaRecorderRef.current.state === 'recording') {
        mediaRecorderRef.current.stop();
      }
    };
  }, []);

  const startRecording = async () => {
    setPermissionError(null);
    try {
      if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
        setPermissionError('متصفحك لا يدعم ميزة تسجيل الصوت المباشر.');
        return;
      }

      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      audioChunksRef.current = [];

      // Determine supported mimeType
      let mimeType = 'audio/webm';
      if (!MediaRecorder.isTypeSupported('audio/webm')) {
        if (MediaRecorder.isTypeSupported('audio/mp4')) {
          mimeType = 'audio/mp4';
        } else {
          mimeType = '';
        }
      }

      const options = mimeType ? { mimeType } : undefined;
      const mediaRecorder = new MediaRecorder(stream, options);
      mediaRecorderRef.current = mediaRecorder;

      mediaRecorder.ondataavailable = (event) => {
        if (event.data && event.data.size > 0) {
          audioChunksRef.current.push(event.data);
        }
      };

      mediaRecorder.onstop = () => {
        const audioBlob = new Blob(audioChunksRef.current, {
          type: mimeType || 'audio/webm',
        });

        // Convert blob to Base64 for database transmission & localStorage preservation
        const reader = new FileReader();
        reader.readAsDataURL(audioBlob);
        reader.onloadend = () => {
          const base64Data = reader.result as string;
          setAudioUrl(base64Data);
          setAudioDuration(recordingDuration);
          onAudioChange(base64Data, recordingDuration);
        };

        // Stop all audio tracks to turn off mic light
        stream.getTracks().forEach((track) => track.stop());
      };

      mediaRecorder.start(250); // collect 250ms chunks
      setIsRecording(true);
      setRecordingDuration(0);

      timerIntervalRef.current = setInterval(() => {
        setRecordingDuration((prev) => prev + 1);
      }, 1000);
    } catch (err: unknown) {
      console.error('Error accessing microphone:', err);
      setPermissionError(
        'تعذر الوصول إلى الميكروفون. يرجى السماح بالإذن في إعدادات المتصفح.',
      );
      setIsRecording(false);
    }
  };

  const stopRecording = () => {
    if (timerIntervalRef.current) {
      clearInterval(timerIntervalRef.current);
      timerIntervalRef.current = null;
    }

    if (mediaRecorderRef.current && mediaRecorderRef.current.state === 'recording') {
      mediaRecorderRef.current.stop();
    }

    setIsRecording(false);
  };

  const deleteRecording = () => {
    setAudioUrl(null);
    setAudioDuration(0);
    setRecordingDuration(0);
    onAudioChange(undefined, 0);
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <label className="flex items-center gap-2 text-xs font-semibold text-[#FFFFFF]">
          <Volume2 className="size-4 text-purple-400" />
          <span>تسجيل رسالة صوتية للمشروع (اختياري)</span>
        </label>
        {audioUrl && (
          <span className="rounded-full bg-emerald-500/15 px-2.5 py-0.5 text-[10px] font-bold text-emerald-300 border border-emerald-500/30">
            تم تسجيل ملاحظة صوتية ({formatTime(audioDuration || recordingDuration)})
          </span>
        )}
      </div>

      {permissionError && (
        <div className="flex items-center gap-2 rounded-xl border border-rose-500/30 bg-rose-500/10 p-3 text-xs text-rose-300">
          <AlertCircle className="size-4 shrink-0 text-rose-400" />
          <span>{permissionError}</span>
        </div>
      )}

      {/* Case 1: Audio Recorded State */}
      {audioUrl ? (
        <div className="relative overflow-hidden rounded-2xl border border-purple-500/30 bg-[#0F0F16] p-4 shadow-lg shadow-purple-950/20">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            {/* Audio Player */}
            <div className="flex-1">
              <audio
                src={audioUrl}
                controls
                className="w-full h-10 rounded-lg filter invert hue-rotate-180 brightness-150 contrast-125"
              />
            </div>

            {/* Action buttons */}
            <div className="flex items-center gap-2 self-end sm:self-center">
              <button
                type="button"
                onClick={startRecording}
                className="inline-flex items-center gap-1.5 rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-xs font-medium text-white transition-all hover:bg-purple-600/20 hover:border-purple-400/40 cursor-pointer"
                title="إعادة التسجيل"
              >
                <RotateCcw className="size-3.5 text-purple-400" />
                <span>إعادة التسجيل</span>
              </button>

              <button
                type="button"
                onClick={deleteRecording}
                className="inline-flex items-center gap-1.5 rounded-xl border border-rose-500/20 bg-rose-500/10 px-3 py-2 text-xs font-medium text-rose-300 transition-all hover:bg-rose-500/20 hover:border-rose-500/40 cursor-pointer"
                title="حذف الصوت"
              >
                <Trash2 className="size-3.5" />
                <span>حذف</span>
              </button>
            </div>
          </div>
        </div>
      ) : isRecording ? (
        /* Case 2: Active Recording State */
        <div className="relative overflow-hidden rounded-2xl border border-rose-500/40 bg-gradient-to-r from-rose-950/40 via-[#120F16] to-purple-950/40 p-4 shadow-xl">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-3">
              <span className="relative flex size-3.5">
                <span className="absolute inline-flex size-full animate-ping rounded-full bg-rose-400 opacity-75" />
                <span className="relative inline-flex size-3.5 rounded-full bg-rose-500" />
              </span>

              <span className="font-mono text-sm font-bold text-rose-300">
                {formatTime(recordingDuration)}
              </span>

              <span className="text-xs font-medium text-white/90">
                جارٍ تسجيل صوتك... تحدث بوضوح
              </span>
            </div>

            <button
              type="button"
              onClick={stopRecording}
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-l from-rose-600 to-rose-500 px-5 py-2.5 text-xs font-bold text-white shadow-lg shadow-rose-900/40 transition-transform hover:scale-[1.02] active:scale-[0.98] cursor-pointer"
            >
              <Square className="size-3.5 fill-current" />
              <span>إنهاء وحفظ التسجيل</span>
            </button>
          </div>
        </div>
      ) : (
        /* Case 3: Idle / Start Recording State */
        <button
          type="button"
          onClick={startRecording}
          className="group relative flex w-full items-center justify-between rounded-2xl border border-dashed border-white/20 bg-white/[0.02] p-4 text-right transition-all duration-300 hover:border-purple-400/60 hover:bg-purple-950/15 cursor-pointer"
        >
          <div className="flex items-center gap-3">
            <div className="flex size-10 shrink-0 items-center justify-center rounded-xl border border-purple-500/30 bg-purple-500/10 text-purple-300 transition-transform group-hover:scale-110">
              <Mic className="size-5" />
            </div>

            <div>
              <p className="text-xs font-bold text-[#FFFFFF]">
                اضغط لتسجيل ملاحظاتك صوتياً عبر الميكروفون
              </p>
              <p className="text-[11px] text-white/70">
                يمكنك شرح فكرة مشروعك بصوتك بدلاً من كتابة كل التفاصيل
              </p>
            </div>
          </div>

          <span className="hidden sm:inline-flex rounded-xl bg-purple-600/20 px-3 py-1.5 text-xs font-bold text-purple-300 border border-purple-500/30 group-hover:bg-purple-600/30">
            بدء التسجيل
          </span>
        </button>
      )}
    </div>
  );
}
