import { useState } from "react";
import Login from "../Components/Login";
import Survey from "../Components/Survey";
import Results from "../Components/Results";
import CareerHorizon from "../Components/Careerhorizon";
import LearningRoadmap from "../Components/Learningroadmap";
import Aichat from "../Components/Aichat";
import UniversityMatch from "../Components/Universitymatch";
import Line from "../Components/Line";
import Path from "../Components/Path";
import Draft from "../Components/Draft";
import EduPathSettings from "../Components/Edupathsettings";

function App() {
  const [logged, setLogged] = useState(false);
  const [answers, setAnswers] = useState({});
  const [view, setView] = useState("survey");

  if (!logged) return <Login onLogin={() => setLogged(true)} />;

  if (view === "results") {
    return (
      <Results
        answers={answers}
        onBack={() => setView("survey")}
        onLogout={() => {
          setLogged(false);
          setView("survey");
        }}
        onNavigate={(target) => {
          if (target === "career") setView("career");
        }}
      />
    );
  }

  if (view === "career") {
    return (
      <CareerHorizon
        answers={answers}
        onBack={() => setView("results")}
        onLogout={() => {
          setLogged(false);
          setView("survey");
        }}
        onNavigate={(target) => {
          if (target === "learning") setView("learning");
        }}
      />
    );
  }

  if (view === "learning") {
    return (
      <LearningRoadmap
        answers={answers}
        onBack={() => setView("career")}
        onLogout={() => {
          setLogged(false);
          setView("survey");
        }}
        onNavigate={(target) => {
          if (target === "aichat") setView("aichat");
        }}
      />
    );
  }

  if (view === "aichat") {
    return (
      <Aichat
        answers={answers}
        onBack={() => setView("learning")}
        onLogout={() => {
          setLogged(false);
          setView("survey");
        }}
        onNavigate={(target) => {
          if (target === "university") setView("university");
        }}
      />
    );
  }

  if (view === "university") {
    return (
      <UniversityMatch
        answers={answers}
        onBack={() => setView("aichat")}
        onLogout={() => {
          setLogged(false);
          setView("survey");
        }}
        onNavigate={(target) => {
          if (target === "line") setView("line");
        }}
      />
    );
  }

  if (view === "line") {
    return (
      <Line
        answers={answers}
        onBack={() => setView("university")}
        onLogout={() => {
          setLogged(false);
          setView("survey");
        }}
        onNavigate={(target) => {
          if (target === "path") setView("path");
        }}
      />
    );
  }

  if (view === "path") {
    return (
      <Path
        answers={answers}
        onBack={() => setView("line")}
        onLogout={() => {
          setLogged(false);
          setView("survey");
        }}
        onNavigate={(target) => {
          if (target === "draft") setView("draft");
        }}
      />
    );
  }

  if (view === "draft") {
    return (
      <Draft
        answers={answers}
        onBack={() => setView("path")}
        onLogout={() => {
          setLogged(false);
          setView("survey");
        }}
        onNavigate={(target) => {
          if (target === "settings") setView("settings");
        }}
      />
    );
  }

  if (view === "settings") {
    return (
      <EduPathSettings
        onBack={() => setView("draft")}
        onLogout={() => {
          setLogged(false);
          setView("survey");
        }}
      />
    );
  }

  return (
    <Survey
      answers={answers}
      setAnswers={setAnswers}
      onLogout={() => setLogged(false)}
      onNext={() => setView("results")}
    />
  );
}

export default App;