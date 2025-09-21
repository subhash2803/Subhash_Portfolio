import React from "react";
import "./ProjectDetails.css";

// Import images
import gameplayImg from "src/assets/logo.jpg";
import SS1 from "src/assets/SS1.jpg";
import SS2 from "src/assets/SS2.jpg";
import SS3 from "src/assets/SS3.jpg";
import SS4 from "src/assets/SS4.jpg";

const SwipeSlide = () => {
  return (
    <div className="onepager-container">
      <div className="onepager-card">
        {/* Website link */}
        <div className="onepager-website">www.swipeandslide.com</div>

        {/* Header */}
        <div className="onepager-header">
          <div className="onepager-header-left">
            <h1 className="brandgen-title">Swipe and Slide</h1>
            <h2 className="brandgen-subtitle">Game Overview</h2>
            <p className="onepager-text">
              Swipe and Slide is a fast-paced and addictive Android game that
              challenges players’ reflexes and concentration. The player
              controls a circular collector to catch falling balls, increase
              their score, and avoid dangerous stones that end the game
              instantly.
            </p>
            <p className="onepager-text">
              With simple swipe controls, smooth graphics, and multiple
              difficulty modes, Swipe and Slide delivers endless fun while
              recording high scores for every level.
            </p>
          </div>

          {/* Circle image */}
          <div className="onepager-image">
            <img src={gameplayImg} alt="Swipe and Slide Gameplay" />
          </div>
        </div>

        {/* Value Propositions */}
        <div className="onepager-section">
          <h3 className="section-title">VALUE PROPOSITIONS</h3>
          <p className="onepager-text">
            <strong>Engaging Gameplay:</strong> Simple swipe controls make it
            easy to pick up and play.
          </p>
          <p className="onepager-text">
            <strong>Replay Value:</strong> Multiple difficulty modes keep both
            beginners and experts challenged.
          </p>
          <p className="onepager-text">
            <strong>Immersive Experience:</strong> Smooth graphics, sound
            effects, and music for an authentic arcade feel.
          </p>
          <p className="onepager-text">
            <strong>Motivation to Improve:</strong> High scores are saved for
            each difficulty, encouraging competition.
          </p>
        </div>

        {/* How it Works */}
        <div className="onepager-body">
          <div className="how-it-works">
            <h3 className="section-title">HOW IT WORKS</h3>
            <div className="steps">
              {[
                "Choose a difficulty: Easy, Medium, or Hard",
                "Swipe to move the circular collector across the screen",
                "Catch falling balls to build your score",
                "Avoid stones — one hit ends the game",
                "Track and beat your high scores in each mode",
              ].map((step, idx) => (
                <div key={idx} className="step-item">
                  <div className="step-number">{idx + 1}</div>
                  <p className="onepager-text">{step}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Game Highlights */}
          <div className="pricing">
            <h3 className="section-title">GAME HIGHLIGHTS</h3>
            <div className="pricing-plan">
              <h4 className="plan-title">🎮 Three Difficulty Modes</h4>
              <p className="onepager-text">
                Easy, Medium, and Hard, each with unique ball speeds
              </p>
            </div>
            <div className="pricing-plan">
              <h4 className="plan-title">🔊 Customizable Sound & Music</h4>
              <p className="onepager-text">
                Enable or disable effects and background music
              </p>
            </div>
            <div className="pricing-plan">
              <h4 className="plan-title">🕹 Smooth Navigation</h4>
              <p className="onepager-text">
                Start, Game Over, and Restart screens for seamless play
              </p>
            </div>
            <div className="pricing-plan">
              <h4 className="plan-title">⚡ Real-Time Graphics</h4>
              <p className="onepager-text">
                Powered by a custom SurfaceView for fluid gameplay
              </p>
            </div>
            <div className="pricing-plan">
              <h4 className="plan-title">🏆 High Score Tracking</h4>
              <p className="onepager-text">
                Separate high scores are saved for each difficulty mode
              </p>
            </div>
          </div>

          <h2
            className="second-page-heading"
            style={{
              textAlign: "center",
              fontSize: "2rem",
              fontWeight: "bold",
              color: "gold",
            }}
          >
            Game Steps
          </h2>

          <div className="second-page">
            <div className="portrait-box">
              <img src={SS1} alt="Portrait 1" />
              <div className="portrait-box-title">Main Screen</div>
              <div className="portrait-box-text">
                Players can select the game’s difficulty level and toggle audio
                settings (mute/unmute).
              </div>
            </div>

            <div className="portrait-box">
              <img src={SS2} alt="Portrait 2" />
              <div className="portrait-box-title">Gameplay Screen</div>
              <div className="portrait-box-text">
                The main play window where players swipe to catch colored balls
                while avoiding stones. Missing a ball or hitting a stone
                immediately ends the game.
              </div>
            </div>

            <div className="portrait-box">
              <img src={SS3} alt="Portrait 3" />
              <div className="portrait-box-title">Score Screen</div>
              <div className="portrait-box-text">
                Displays the player’s score after each round, along with a
                Restart option.
              </div>
            </div>

            <div className="portrait-box">
              <img src={SS4} alt="Portrait 4" />
              <div className="portrait-box-title">High Score Screen</div>
              <div className="portrait-box-text">
                Shows the highest scores achieved in all three difficulty
                levels.
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SwipeSlide;
