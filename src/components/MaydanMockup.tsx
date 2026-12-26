import { Check, Eye, Flame, Gamepad2, Languages, Lock, Zap } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { Spark } from './Icons';

/**
 * Maydan — lively classroom quiz arena. The mockup follows Maydan's midnight-blue
 * control-room palette (mint, sky, coral, amber, violet) and speaks the visitor's language.
 */
export function MaydanMockup() {
  const { t, isRTL } = useApp();
  const m = t.products.maydanMock;

  return (
    <div className="md-mock" dir={isRTL ? 'rtl' : 'ltr'} aria-hidden="true">
      <div className="md-browser">
        <div className="md-chrome" dir="ltr">
          <span className="md-dots">
            <i />
            <i />
            <i />
          </span>
          <span className="md-address">
            <Lock />
            maydan.ghawadi.com
          </span>
          <span className="md-chrome-tag">Maydan</span>
        </div>

        <div className="md-app">
          <div className="md-topbar">
            <span className="md-brand" dir="ltr">
              <span className="md-logo">
                <Spark />
                <i />
              </span>
              <b>Maydan</b>
              <small lang="ar">ميدان</small>
            </span>

            <span className="md-room">
              <i className="md-live-dot" />
              <span>{m.live}</span>
              <span className="md-room-code" dir="ltr">
                {m.room}
              </span>
            </span>

            <span className="md-director">
              <Eye />
              <span>{m.director}</span>
            </span>
          </div>

          <div className="md-hud">
            <div className="md-team md-team--a">
              <span className="md-team-dot" />
              <span className="md-team-name">{m.teamA}</span>
              <b>320</b>
            </div>

            <div className="md-mode">
              <span className="md-mode-name">{m.mode}</span>
              <span className="md-timer">07</span>
            </div>

            <div className="md-team md-team--b">
              <b>280</b>
              <span className="md-team-name">{m.teamB}</span>
              <span className="md-team-dot" />
            </div>
          </div>

          <div className="md-arena">
            <span className="md-glow md-glow--a" />
            <span className="md-glow md-glow--b" />
            <div className="md-floor" />

            <span className="md-pad md-pad--1" />
            <span className="md-pad md-pad--2" />
            <span className="md-pad md-pad--3" />

            <span className="md-token md-token--1">
              <i />
            </span>
            <span className="md-token md-token--2">
              <i />
            </span>
            <span className="md-token md-token--3">
              <i />
            </span>
            <span className="md-token md-token--4">
              <i />
            </span>

            <div className="md-quiz">
              <div className="md-quiz-head">
                <span className="md-quiz-label">{m.questionLabel}</span>
                <span className="md-quiz-streak">
                  <Flame />
                  <span dir="ltr">×4</span>
                </span>
              </div>

              <p className="md-question">{m.question}</p>

              <div className="md-options">
                {m.options.map((option, index) => (
                  <span className={`md-option ${index === 2 ? 'is-correct' : ''}`} key={option}>
                    <b dir="ltr">{'ABCD'[index]}</b>
                    <span>{option}</span>
                    {index === 2 ? <Check /> : null}
                  </span>
                ))}
              </div>
            </div>

            <div className="md-super">
              <span className="md-super-label">
                <Zap />
                {m.super}
              </span>
              <span className="md-super-bar">
                <i />
              </span>
              <span className="md-super-ready">{m.superReady}</span>
            </div>
          </div>
        </div>
      </div>

      <div className="md-float md-float--modes">
        <span className="md-float-icon">
          <Gamepad2 />
        </span>
        <span>{m.modes}</span>
      </div>

      <div className="md-float md-float--bilingual">
        <span className="md-float-icon is-coral">
          <Languages />
        </span>
        <span>{m.bilingual}</span>
      </div>
    </div>
  );
}
