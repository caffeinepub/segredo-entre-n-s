import { useState } from 'react';
import { useGameState } from '../hooks/useGameState';
import { IntensityLevel } from '../backend';
import { X } from 'lucide-react';

interface CustomDareFormProps {
  onClose: () => void;
}

export default function CustomDareForm({ onClose }: CustomDareFormProps) {
  const { addCustomDare } = useGameState();
  const [text, setText] = useState('');
  const [intensity, setIntensity] = useState<IntensityLevel>(IntensityLevel.moderate);

  const handleSubmit = () => {
    if (!text.trim()) return;
    addCustomDare(text.trim(), intensity);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-5 bg-background/80 backdrop-blur-sm animate-fade-in">
      <div className="w-full max-w-sm bg-gradient-card rounded-2xl border border-border shadow-card-dark p-6 animate-slide-up">
        <div className="flex items-center justify-between mb-5">
          <h3 className="font-display text-xl text-foreground">Create Custom Dare</h3>
          <button
            onClick={onClose}
            className="text-muted-foreground hover:text-foreground transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex flex-col gap-4">
          <div>
            <label className="text-xs text-muted-foreground uppercase tracking-wider mb-2 block">
              Dare Description
            </label>
            <textarea
              value={text}
              onChange={e => setText(e.target.value)}
              placeholder="Describe the dare..."
              rows={3}
              maxLength={200}
              className="w-full bg-input border border-border rounded-xl px-4 py-3 text-foreground text-sm focus:outline-none focus:border-glow-wine transition-all resize-none"
            />
            <p className="text-xs text-muted-foreground mt-1 text-right">{text.length}/200</p>
          </div>

          <div>
            <label className="text-xs text-muted-foreground uppercase tracking-wider mb-2 block">
              Intensity Level
            </label>
            <div className="grid grid-cols-3 gap-2">
              {[
                { value: IntensityLevel.moderate, label: 'Moderate', emoji: '🌶️' },
                { value: IntensityLevel.bold, label: 'Bold', emoji: '🔥' },
                { value: IntensityLevel.wild, label: 'Wild', emoji: '⚡' },
              ].map(({ value, label, emoji }) => (
                <button
                  key={value}
                  onClick={() => setIntensity(value)}
                  className={`flex flex-col items-center gap-1 p-3 rounded-xl border-2 transition-all duration-200 ${
                    intensity === value
                      ? 'border-primary bg-primary/10'
                      : 'border-border bg-muted/20 hover:border-primary/30'
                  }`}
                >
                  <span className="text-xl">{emoji}</span>
                  <span className="text-xs font-medium text-foreground">{label}</span>
                </button>
              ))}
            </div>
          </div>

          <div className="flex gap-3 mt-2">
            <button
              onClick={onClose}
              className="flex-1 py-3 rounded-xl border border-border text-muted-foreground hover:text-foreground transition-all text-sm"
            >
              Cancel
            </button>
            <button
              onClick={handleSubmit}
              disabled={!text.trim()}
              className={`flex-1 py-3 rounded-xl font-semibold text-sm transition-all duration-200 ${
                text.trim()
                  ? 'bg-gradient-wine text-foreground glow-wine hover:opacity-90'
                  : 'bg-muted/30 text-muted-foreground cursor-not-allowed'
              }`}
            >
              Save Dare
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
