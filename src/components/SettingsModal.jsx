import React, { useState } from 'react';
import { X, Key, Info, MapPin } from 'lucide-react';

export default function SettingsModal({
  isOpen,
  onClose,
  apiKey,
  onSaveKey,
  chartStyle,
  onSaveChartStyle
}) {
  const [keyInput, setKeyInput] = useState(apiKey);
  const [styleInput, setStyleInput] = useState(chartStyle);

  if (!isOpen) return null;

  const handleSave = () => {
    onSaveKey(keyInput);
    onSaveChartStyle(styleInput);
    onClose();
  };

  return (
    <div className="modal-overlay">
      <div className="modal-content glass-panel" style={{ border: '1px solid var(--gold-aurum)' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
          <h2 style={{ margin: 0, display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Key size={18} /> Astro Settings
          </h2>
          <button onClick={onClose} className="settings-btn" style={{ padding: '6px' }}>
            <X size={16} />
          </button>
        </div>

        <div className="form-group">
          <label style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
            Gemini API Key
          </label>
          <input
            type="password"
            className="input-field"
            value={keyInput}
            onChange={(e) => setKeyInput(e.target.value)}
            placeholder="AI Predictions Key (Optional)"
          />
          <span style={{ fontSize: '11px', color: '#a3a7c0', display: 'flex', alignItems: 'center', gap: '4px', marginTop: '4px' }}>
            <Info size={12} /> Key is saved locally. If left blank, high-quality local template reports will be used.
          </span>
        </div>

        <div className="form-group" style={{ marginTop: '15px' }}>
          <label>Kundali Grid Style</label>
          <div style={{ display: 'flex', gap: '15px', marginTop: '5px' }}>
            <label style={{ display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer', fontSize: '14px' }}>
              <input
                type="radio"
                name="chartStyle"
                value="North"
                checked={styleInput === 'North'}
                onChange={() => setStyleInput('North')}
                style={{ accentColor: 'var(--gold-aurum)' }}
              />
              North Indian Diamond Grid
            </label>
            <label style={{ display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer', fontSize: '14px' }}>
              <input
                type="radio"
                name="chartStyle"
                value="South"
                checked={styleInput === 'South'}
                onChange={() => setStyleInput('South')}
                style={{ accentColor: 'var(--gold-aurum)' }}
              />
              South Indian Square Grid
            </label>
          </div>
        </div>

        <div className="modal-actions">
          <button onClick={onClose} className="text-btn">Cancel</button>
          <button onClick={handleSave} className="cosmic-btn" style={{ padding: '10px 20px', fontSize: '12px' }}>Save Changes</button>
        </div>
      </div>
    </div>
  );
}
