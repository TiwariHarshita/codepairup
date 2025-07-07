import React, { useState } from "react";
import {
  ChevronRight,
  Terminal,
  Heart,
  User,
  Mail,
  Code,
  Brackets,
} from "lucide-react";
import { useToast } from "../hooks/use-toast";
import "../style/UserIntroForm.css";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import API from "../services/api"; // ✅ use your backend

const questions = [
  {
    label: "What's your name?",
    name: "name",
    type: "text",
    icon: User,
    comment: (name) => `const developer = "${name}"; // Nice to meet you! 👋`,
    placeholder: "Enter your full name",
  },
  {
    label: "Your skill level",
    name: "skillLevel",
    type: "select",
    icon: Code,
    options: ["Beginner", "Intermediate", "Advanced"],
    comment: (level) => {
      if (level === "Beginner") return `// Let's build your foundation 💡`;
      if (level === "Intermediate") return `// Nice! Time to level up 🚀`;
      if (level === "Advanced") return `// You're a pro! Let's get started 🔥`;
      return `// Select your skill level`;
    },
  },
  {
    label: "Preferred language",
    name: "language",
    type: "text",
    icon: Brackets,
    comment: (lang) => {
      if (!lang) return `// Pick your weapon of choice ⚔️`;
      const lower = lang.toLowerCase();
      if (lower === "javascript") return `// JavaScript? Classic. Let's build the web`;
      if (lower === "python") return `// Python detected. Time for clean syntax`;
      if (lower === "typescript") return `// TypeScript? Respect. Safety first`;
      if (lower === "rust") return `// Rust? Who hurt you bro`;
      if (lower === "go") return `// Go mode: activated`;
      if (lower === "c++") return `// C++ huh? You like pain don't you`;
      if (lower === "java") return `// Java. OOP warrior unlocked`;
      if (lower === "kotlin") return `// Kotlin? Fancy and functional`;
      if (lower === "swift") return `// Swift? iOS dev era begins`;
      if (lower === "php") return `// PHP? You're built different`;
      return `// ${lang}? Let's get into it`;
    },
  },
  {
    label: " Tell us a little more...who are you beyond the username?",
    name: "about",
    type: "text",
    icon: Heart,
    optional: true,
    comment: () => `const interests = [...yourInterests]; // Compiled! ✨`,
    placeholder: "Web development, AI, Design...",
  },

  {
    label: "Choose your avatar",
    name: "avatar",
    type: "avatar", 
    icon: User,
    comment: () => `// Avatar locked and loaded 🎯`,
    options: [
      "/avatars/1.png",
      "/avatars/2.png",
      "/avatars/3.png",
      "/avatars/4.png",
     "/avatars/5.png",
      "/avatars/6.png",
      "/avatars/7.png",
      "/avatars/8.png"
    ],
  },
];

const UserIntroForm = () => {
  const { user, refreshUserData } = useAuth();
  const navigate = useNavigate();
  const [step, setStep] = useState(0);
  const [formData, setFormData] = useState({});
  const [showComment, setShowComment] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [slideDirection, setSlideDirection] = useState("right");
  const [isTransitioning, setIsTransitioning] = useState(false);
  const { toast } = useToast();

  const current = step < questions.length ? questions[step] : null;
  const progress = ((step + 1) / questions.length) * 100;

  const getSlideDirection = () => {
    const directions = ["right", "left", "down", "up"];
    return directions[step % directions.length];
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [current.name]: e.target.value });
  };

  const handleNext = async () => {
    if (!formData[current.name] && !current.optional) {
      toast({
        title: "Please fill in this field",
        description: "This information is required to continue.",
        variant: "destructive",
      });
      return;
    }

    setIsLoading(true);

    if (current.comment) {
      setShowComment(true);
      await new Promise((resolve) => setTimeout(resolve, 1500));
      setShowComment(false);
    }

    setIsTransitioning(true);
    await new Promise((resolve) => setTimeout(resolve, 300));

    setSlideDirection(getSlideDirection());
    setStep(step + 1);
    setIsTransitioning(false);
    setIsLoading(false);
  };

  const handleSubmit = async () => {
    setIsLoading(true);

    try {
      const token = localStorage.getItem("token");

      const res = await API.post("/auth/update-user", {
        token,
        formData: {
          ...formData,
          email: user.email,
        },
      });

      toast({
        title: "// Success: Profile initialized!",
        description: "Ready to start coding your journey!",
      });

      localStorage.setItem("user", JSON.stringify(res.data.user));
      await API.post("/auth/update-user", { formData }); // sends form info

      await refreshUserData(); // pulls latest info from backend
      navigate("/dashboard");
    } catch (err) {
      console.error("Failed to save onboarding data", err);
      toast({
        title: "Error saving profile",
        description: "Please try again",
        variant: "destructive",
      });
    }

    setIsLoading(false);
  };

  const Icon = current?.icon || Terminal;

  if (step >= questions.length) {
    return (
      <div className="completion-screen">
        <div className="background-container">
          <div className="floating-code-element emerald">{'{'}</div>
          <div className="floating-code-element blue">{'<>'}</div>
          <div className="floating-code-element purple">{'[]'}</div>
          <div className="floating-code-element cyan">{'()'}</div>
          <div className="floating-code-element yellow">{';;'}</div>
        </div>

        <div className="completion-content">
          <div className="completion-icon-container">
            <div className="completion-icon">
              <Terminal />
            </div>
            <h2 className="completion-title">// Success! 🎉</h2>
            <p className="completion-subtitle">
              console.log("Profile initialized successfully");
            </p>
          </div>
          <button
            onClick={handleSubmit}
            disabled={isLoading}
            className="execute-button"
          >
            {isLoading ? (
              <>
                <div className="loading-spinner"></div>initializing...
              </>
            ) : (
              <>
                execute() <ChevronRight className="chevron-icon" />
              </>
            )}
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="user-intro-form">
      <div className="background-container"></div>
      <div className="content-container">
        <div className="form-wrapper">
          <div className="terminal-header">
            <div className="terminal-window">
              <div className="terminal-controls">
                <div className="dot red"></div>
                <div className="dot yellow"></div>
                <div className="dot green"></div>
              </div>
              <span className="loader-reach">
                user-setup.js - Step {step + 1}/{questions.length}
              </span>
              <span className="loader-reach">{Math.round(progress)}% complete</span>
            </div>
            <div className="progress-bar-container">
              <div className="progress-bar" style={{ width: `${progress}%` }}></div>
            </div>
          </div>

          <div
            className={`question-card ${
    isTransitioning ? `transitioning slide-${slideDirection}` : ""
  } ${current.type === "avatar" ? "avatar-layout" : ""}`}
          >
            <div className="question-header">
              <div className="question-icon-container">
                <div className="question-icon">
                  <Icon />
                </div>
                <div className="question-content">
                  <h2>{current.label}</h2>
                  {step === 0 && (
                    <p className="question-subtitle">
                      // Let's configure your profile
                    </p>
                  )}
                </div>
              </div>
            </div>

            <div className="input-container">
  {current.type === "select" ? (
    <select
      name={current.name}
      onChange={handleChange}
      value={formData[current.name] || ""}
      className="form-select"
    >
      <option value="">// Select your level</option>
      {current.options.map((opt) => (
        <option key={opt} value={opt}>
          {opt}
        </option>
      ))}
    </select>
  ) : current.type === "avatar" ? (
    <div className="avatar-question-layout">
      <div className="avatar-grid fade-in-grid">
        {current.options.map((imgSrc, index) => (
          <div
            key={index}
            className={`avatar-option ${formData.avatar === imgSrc ? "selected" : ""}`}
            onClick={() => setFormData({ ...formData, avatar: imgSrc })}
            style={{ animationDelay: `${index * 100}ms` }}
          >
            <img src={imgSrc} alt={`Avatar ${index + 1}`} className="avatar-img" />
          </div>
        ))}
      </div>
      <div className="button-container avatar-button-container">
        <button
          onClick={handleNext}
          disabled={isLoading}
          className="next-button"
        >
          {isLoading ? (
            <>
              <div className="loading-spinner"></div> processing...
            </>
          ) : (
            <>
              next() <ChevronRight className="chevron-icon" />
            </>
          )}
        </button>
      </div>
    </div>
  ) : (
    <input
      type={current.type}
      name={current.name}
      value={formData[current.name] || ""}
      onChange={handleChange}
      placeholder={current.placeholder}
      className="form-input"
      required={!current.optional}
    />
  )}
</div>

            {showComment && current.comment && (
              <div className="comment-display">
                <p className="comment-text">
                  {current.comment(formData[current.name] || "")}
                </p>
              </div>
            )}

            <div className="button-container">
              <button
                onClick={handleNext}
                disabled={isLoading}
                className="next-button"
              >
                {isLoading ? (
                  <>
                    <div className="loading-spinner"></div> processing...
                  </>
                ) : (
                  <>
                    next() <ChevronRight className="chevron-icon" />
                  </>
                )}
              </button>

              {current.optional && (
                <button onClick={handleNext} className="skip-button">
                  // skip →
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default UserIntroForm;