// TestMath.jsx
import React from "react";
import { MathJax, MathJaxContext } from "better-react-mathjax";

const config = {
  tex: {
    inlineMath: [['$', '$']],
    displayMath: [['$$', '$$']],
  },
};

const TestMath = () => {
  const content = "This is Euler's identity:\n\n$$e^{i\\pi} + 1 = 0$$";

  return (
    <MathJaxContext config={config}>
      <MathJax dynamic>
       <div style={{ whiteSpace: "pre-line" }}>{content}</div>
      </MathJax>
    </MathJaxContext>
  );
};

export default TestMath;