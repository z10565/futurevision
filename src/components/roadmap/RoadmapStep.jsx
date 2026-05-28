import React, { useState } from 'react';
import StepTypeCard from './StepTypeCard.jsx';

export default function RoadmapStep({ step }) {
  const [expanded, setExpanded] = useState(false);
  return <StepTypeCard step={step} expanded={expanded} onToggle={() => setExpanded(!expanded)} />;
}
