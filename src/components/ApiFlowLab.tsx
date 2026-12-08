import { useState } from "react";
import { ArrowDown, ArrowRight, Code2, MessageSquare, Network, RefreshCw, Search } from "lucide-react";

type Flow = "gemini" | "jikan";

const examples = {
  gemini: {
    title: "AI Chatbot · Gemini REST API",
    subtitle: "Illustrative request flow based on the project's recorded integration.",
    method: "POST",
    endpoint: "Gemini 1.5 Flash · generateContent",
    request: '{\n  "contents": [{\n    "parts": [{\n      "text": "Explain machine learning"\n    }]\n  }]\n}',
    response: '{\n  "candidates": [{\n    "content": {\n      "parts": [{\n        "text": "Machine learning..." \n      }]\n    }\n  }]\n}',
    steps: [
      { title: "Prompt entered", body: "A visitor types a question into the Streamlit chat interface.", icon: MessageSquare },
      { title: "Python prepares request", body: "The app packages the user prompt into a request body for the model endpoint.", icon: Code2 },
      { title: "HTTP POST request", body: "Python sends the request to the Gemini 1.5 Flash REST API. Credentials are not displayed in this teaching example.", icon: Network },
      { title: "Model response", body: "The service returns generated text in its response payload.", icon: RefreshCw },
      { title: "Chat renders answer", body: "The application displays the returned response in the conversation.", icon: MessageSquare }
    ]
  },
  jikan: {
    title: "Animekin · Jikan REST API",
    subtitle: "Illustrative search flow using the public Jikan API v4.",
    method: "GET",
    endpoint: "https://api.jikan.moe/v4/anime?q=one%20piece",
    request: "GET /v4/anime?q=one%20piece\nAccept: application/json",
    response: '{\n  "data": [{\n    "mal_id": 21,\n    "title": "One Piece",\n    "url": "https://myanimelist.net/anime/21"\n  }]\n}',
    steps: [
      { title: "Search entered", body: "A visitor searches for an anime title or selects a genre filter.", icon: Search },
      { title: "JavaScript builds query", body: "The frontend creates a query string and prepares an HTTP GET request.", icon: Code2 },
      { title: "Jikan returns JSON", body: "The application requests public anime metadata from the Jikan API v4.", icon: Network },
      { title: "Results mapped to UI", body: "The frontend reads the response and renders matching anime cards and details.", icon: RefreshCw },
      { title: "Visitor refines results", body: "Search, sorting and genre filters update the visible list.", icon: MessageSquare }
    ]
  }
};

export default function ApiFlowLab() {
  const [flow, setFlow] = useState<Flow>("gemini");
  const [step, setStep] = useState(0);
  const example = examples[flow];
  const current = example.steps[step];
  const StepIcon = current.icon;

  const chooseFlow = (next: Flow) => {
    setFlow(next);
    setStep(0);
  };

  return (
    <section className="section api-flow-section">
      <div className="section-head">
        <div><small className="eyebrow">API INTEGRATION LAB / 03</small><h2>Follow a real integration pattern.</h2></div>
        <Network className="section-symbol" />
      </div>
      <div className="api-flow-panel">
        <div className="api-flow-toolbar">
          <div className="api-flow-tabs" role="group" aria-label="Choose API integration example">
            <button className={flow === "gemini" ? "active" : ""} onClick={() => chooseFlow("gemini")}>AI Chatbot · POST</button>
            <button className={flow === "jikan" ? "active" : ""} onClick={() => chooseFlow("jikan")}>Animekin · GET</button>
          </div>
          <span className="api-method">{example.method}</span>
        </div>
        <div className="api-flow-content">
          <div className="api-flow-main">
            <small className="eyebrow">{example.title}</small>
            <p className="api-flow-subtitle">{example.subtitle}</p>
            <div className="api-endpoint"><span>{example.method}</span><code>{example.endpoint}</code></div>
            <div className="api-step-list">
              {example.steps.map((item, index) => {
                const Icon = item.icon;
                return <button key={item.title} className={index === step ? "api-step active" : "api-step"} onClick={() => setStep(index)}>
                  <span className="api-step-icon"><Icon size={16} /></span>
                  <span><b>{item.title}</b><small>STEP {String(index + 1).padStart(2, "0")}</small></span>
                  {index === step && <ArrowRight size={15} />}
                </button>;
              })}
            </div>
            <div className="api-step-detail"><span className="api-step-number">{String(step + 1).padStart(2, "0")}</span><div><b>{current.title}</b><p>{current.body}</p></div></div>
          </div>
          <div className="api-code-side">
            <div className="code-window">
              <div className="code-window-head"><span><i /><i /><i /></span><small>REQUEST EXAMPLE</small></div>
              <pre>{example.request}</pre>
            </div>
            <div className="code-window response-window">
              <div className="code-window-head"><span><i /><i /><i /></span><small>ILLUSTRATIVE RESPONSE</small></div>
              <pre>{example.response}</pre>
            </div>
            <p className="api-disclaimer">Teaching example only. Payloads are illustrative and do not expose credentials or claim to reproduce the exact original source code.</p>
          </div>
        </div>
        <div className="api-flow-footer"><button className="button-quiet" onClick={() => setStep((value) => Math.max(0, value - 1))} disabled={step === 0}>Previous step</button><span>STEP {step + 1} OF {example.steps.length}</span><button className="button-primary" onClick={() => setStep((value) => Math.min(example.steps.length - 1, value + 1))} disabled={step === example.steps.length - 1}>Next step <ArrowDown size={14} /></button></div>
      </div>
    </section>
  );
}
