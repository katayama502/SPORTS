/* global React, ReactDOM, TweaksPanel, useTweaks, TweakSection, TweakColor, TweakRadio, TweakToggle */

const TweakDefaults = /*EDITMODE-BEGIN*/{
  "accent": "#e8202a",
  "accent2": "#1f3fbf",
  "headlineFont": "brush",
  "noise": true,
  "playVideo": true
}/*EDITMODE-END*/;

function TweaksApp() {
  const [t, setTweak] = useTweaks(TweakDefaults);

  React.useEffect(() => {
    document.documentElement.style.setProperty('--accent', t.accent);
    document.documentElement.style.setProperty('--accent-2', t.accent2);
  }, [t.accent, t.accent2]);

  React.useEffect(() => {
    document.body.classList.toggle('noise', t.noise);
  }, [t.noise]);

  React.useEffect(() => {
    const fonts = {
      brush: '"Reggae One", "RocknRoll One", "Noto Sans JP", sans-serif',
      rock: '"RocknRoll One", "Reggae One", "Noto Sans JP", sans-serif',
      sans: '900 1em/0.95 "Noto Sans JP", sans-serif',
    };
    document.documentElement.style.setProperty('--f-brush', fonts[t.headlineFont] || fonts.brush);
  }, [t.headlineFont]);

  React.useEffect(() => {
    const v = document.querySelector('.hero__video video');
    if (!v) return;
    if (t.playVideo) v.play().catch(()=>{});
    else v.pause();
  }, [t.playVideo]);

  return (
    <TweaksPanel title="Tweaks">
      <TweakSection title="アクセントカラー">
        <TweakColor
          label="Primary"
          value={t.accent}
          onChange={(v) => setTweak('accent', v)}
          options={['#e8202a', '#ff6b00', '#00d4a4', '#ffd400']}
        />
        <TweakColor
          label="Secondary"
          value={t.accent2}
          onChange={(v) => setTweak('accent2', v)}
          options={['#1f3fbf', '#7c2bff', '#0d9488', '#0a1b5e']}
        />
      </TweakSection>
      <TweakSection title="タイポグラフィ">
        <TweakRadio
          label="見出しフォント"
          value={t.headlineFont}
          onChange={(v) => setTweak('headlineFont', v)}
          options={[
            { value: 'brush', label: 'Brush' },
            { value: 'rock', label: 'Rock' },
            { value: 'sans', label: 'Sans' },
          ]}
        />
      </TweakSection>
      <TweakSection title="エフェクト">
        <TweakToggle
          label="ノイズオーバーレイ"
          value={t.noise}
          onChange={(v) => setTweak('noise', v)}
        />
        <TweakToggle
          label="ヒーロー動画再生"
          value={t.playVideo}
          onChange={(v) => setTweak('playVideo', v)}
        />
      </TweakSection>
    </TweaksPanel>
  );
}

const tweaksMount = document.createElement('div');
document.body.appendChild(tweaksMount);
ReactDOM.createRoot(tweaksMount).render(<TweaksApp />);
