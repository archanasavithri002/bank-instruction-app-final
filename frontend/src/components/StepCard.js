function StepCard({ stepNumber, stepText }) {
  return (
    <div className="step-card">
      <div className="step-number">{stepNumber}</div>
      <div>{stepText}</div>
    </div>
  );
}

export default StepCard;
