import React from "react";
import "./ProjectDetails.css";

// Rough placeholder images (replace with actual assets later)
import Step1 from "../../assets/SP1.png";
import Step2 from "../../assets/SP2.png";
import Step3 from "../../assets/SP3.png";
import Step4 from "../../assets/SP4.png";

const StudentRiskPredictor = () => {
  return (
    <div className="onepager-container">
      <div className="onepager-card">
        {/* Top Website/Project Link */}
        <div className="onepager-website">www.student-risk-predictor.com</div>

        {/* Title Section */}
        <div className="onepager-header">
          <div className="onepager-header-left">
            <h1 className="brandgen-title">STUDENT RISK PREDICTOR</h1>
            <h2 className="brandgen-subtitle">
              AI-Powered Early Warning System for Academic Success
            </h2>
            <p className="onepager-text">
              Many students face challenges such as low grades, poor attendance,
              or lack of engagement, which often remain unnoticed until it’s too
              late. The Student Risk Predictor leverages data-driven insights to
              identify at-risk students early and provide timely interventions.
            </p>
            <p className="onepager-text">
              By analyzing academic records, attendance patterns, and behavioral
              indicators, the system helps educators take proactive measures,
              ensuring improved performance, retention, and student well-being.
            </p>
          </div>

          {/* Image */}
          <div className="onepager-image">
            <img
              src="https://images.pexels.com/photos/5905701/pexels-photo-5905701.jpeg?auto=compress&cs=tinysrgb&w=600"
              alt="Student Risk Analysis"
            />
          </div>
        </div>

        {/* Value Propositions */}
        <div className="onepager-section">
          <h3 className="section-title">VALUE PROPOSITIONS</h3>
          <p className="onepager-text">
            Identifies at-risk students early using predictive analytics.
          </p>
          <p className="onepager-text">
            Improves academic performance with personalized recommendations.
          </p>
          <p className="onepager-text">
            Reduces dropout rates by addressing challenges proactively.
          </p>
          <p className="onepager-text">
            Assists educators and institutions in data-driven decision-making.
          </p>
        </div>

        {/* How it Works + Technology Used */}
        <div className="onepager-body">
          {/* How it Works */}
          <div className="how-it-works">
            <h3 className="section-title">HOW IT WORKS</h3>
            <div className="steps">
              {[
                "Collects student data (attendance, grades, demographics).",
                "Applies machine learning models to predict risk scores.",
                "Generates visual dashboards with risk levels.",
                "Provides tailored recommendations for intervention.",
                "Sends alerts to educators for timely support.",
              ].map((step, idx) => (
                <div key={idx} className="step-item">
                  <div className="step-number">{idx + 1}</div>
                  <p className="onepager-text">{step}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Technology Stack */}
          <div className="pricing">
            <h3 className="section-title">TECHNOLOGY USED</h3>
            <div className="pricing-plan">
              <h4 className="plan-title">Data Processing</h4>
              <p className="onepager-text">
                Python (Pandas, NumPy, Scikit-learn)
              </p>
            </div>
            <div className="pricing-plan">
              <h4 className="plan-title">Prediction Models</h4>
              <p className="onepager-text">
                Logistic Regression, Random Forest, XGBoost
              </p>
            </div>
            <div className="pricing-plan">
              <h4 className="plan-title">Visualization</h4>
              <p className="onepager-text">
                Power BI / Tableau for interactive dashboards <br />
                Matplotlib & Seaborn for analysis
              </p>
            </div>
            <div className="pricing-plan">
              <h4 className="plan-title">Deployment</h4>
              <p className="onepager-text">
                Flask / Django backend <br />
                React frontend for web access
              </p>
            </div>
          </div>
        </div>

        {/* Expected Outcomes */}
        <div className="onepager-section">
          <h3 className="section-title">EXPECTED OUTCOMES</h3>
          <p className="onepager-text">
            The system will accurately predict student risks, recommend
            corrective actions, and enable institutions to improve academic
            success, reduce failure rates, and foster better student engagement.
          </p>
        </div>

        {/* Future Enhancements */}
        <div className="onepager-section">
          <h3 className="section-title">FUTURE ENHANCEMENTS</h3>
          <p className="onepager-text">
            • Integration with Learning Management Systems (LMS) <br />
            • AI-based personalized study plans <br />
            • Mobile app for student self-assessment <br />• Predictive analysis
            for career guidance
          </p>
        </div>

        {/* ---------------- SECOND PAGE ---------------- */}
        <h2
          className="second-page-heading"
          style={{
            textAlign: "center",
            fontSize: "2rem",
            fontWeight: "bold",
            color: "gold",
            marginTop: "2rem",
          }}
        >
          STUDENT RISK PREDICTION PROCESS
        </h2>

        <div className="second-page">
          <div className="portrait-box">
            <img src={Step1} alt="Step 1" />
            <div className="portrait-box-title">Upload the Excel file</div>
            <div className="portrait-box-text">
              Collect academic, attendance, and behavior data for each student.
            </div>
          </div>

          <div className="portrait-box">
            <img src={Step2} alt="Step 2" />
            <div className="portrait-box-title">Risk Summary</div>
            <div className="portrait-box-text">
              The model analyzes data to calculate a student’s risk probability.
            </div>
          </div>

          <div className="portrait-box">
            <img src={Step3} alt="Step 3" />
            <div className="portrait-box-title">Recommendation</div>
            <div className="portrait-box-text">
              System suggests interventions like tutoring, mentoring, or
              counseling.
            </div>
          </div>

          <div className="portrait-box">
            <img src={Step4} alt="Step 4" />
            <div className="portrait-box-title">Scores & Suggestions</div>
            <div className="portrait-box-text">
              Dashboard provides individual scores and improvement strategies.
            </div>
          </div>
        </div>

        {/* Thank You Section */}
        <div className="onepager-section">
          <h3 className="section-title">THANK YOU :)</h3>
          <p className="onepager-text">
            We hope you liked our Student Risk Predictor project demonstration!
          </p>
        </div>
      </div>
    </div>
  );
};

export default StudentRiskPredictor;
