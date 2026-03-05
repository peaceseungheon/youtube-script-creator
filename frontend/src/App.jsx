import { useState } from "react";
import "./App.css";

function App() {
  const [urls, setUrls] = useState([""]);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState("");

  const handleAddUrl = () => {
    setUrls([...urls, ""]);
  };

  const handleRemoveUrl = (index) => {
    const newUrls = urls.filter((_, i) => i !== index);
    setUrls(newUrls.length ? newUrls : [""]);
  };

  const handleChangeUrl = (index, value) => {
    const newUrls = [...urls];
    newUrls[index] = value;
    setUrls(newUrls);
  };

  const handleGenerate = async () => {
    const validUrls = urls.filter((url) => url.trim() !== "");
    if (validUrls.length === 0) {
      setError("Please enter at least one URL.");
      return;
    }

    setLoading(true);
    setError("");
    setResult(null);

    try {
      const response = await fetch(
        import.meta.env.VITE_SERVER_URL + "/api/generate-script",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ urls: validUrls }),
        },
      );

      if (!response.ok) {
        const err = await response.json();
        throw new Error(err.detail || "Script generation failed");
      }

      const data = await response.json();
      setResult(data.script);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleCopy = () => {
    if (result) {
      navigator.clipboard.writeText(result);
      alert("Copied to clipboard!");
    }
  };

  return (
    <div className="container">
      <header className="header">
        <h1>⚔️ 군사/안보 유튜브 대본 생성기</h1>
        <p>
          유튜브 영상 및 뉴스 기사 링크를 입력하시면, AI가 방대한 자료를
          분석하여 매력적인 밀리터리 유튜브 영상 대본을 자동 생성합니다.
        </p>
      </header>

      <main className="main-content">
        <section className="input-section">
          <h2>소스 URL 입력</h2>
          <p className="hint">
            유튜브 링크(youtu.be, youtube.com) 또는 뉴스 기사 웹페이지 링크를
            입력하세요.
          </p>

          <div className="url-list">
            {urls.map((url, index) => (
              <div key={index} className="url-input-group">
                <input
                  type="text"
                  placeholder={`URL ${index + 1} (ex. https://youtu.be/... or https://news...)`}
                  value={url}
                  onChange={(e) => handleChangeUrl(index, e.target.value)}
                  className="url-input"
                />
                <button
                  onClick={() => handleRemoveUrl(index)}
                  className="btn-icon btn-remove"
                  title="Remove URL"
                >
                  ✕
                </button>
              </div>
            ))}
          </div>

          <div className="actions">
            <button onClick={handleAddUrl} className="btn-secondary">
              + 링크 추가
            </button>
            <button
              onClick={handleGenerate}
              className="btn-primary"
              disabled={loading}
            >
              {loading
                ? "대본 생성 중 (최대 1~3분 소요)..."
                : "✨ 군사안보 대본 자동 생성"}
            </button>
          </div>

          {error && <div className="error-msg">{error}</div>}
        </section>

        {loading && (
          <div className="loading-state">
            <div className="spinner"></div>
            <p>
              AI가 자료를 시청하고 기사를 스크랩하며 읽고 분석중입니다... 잠시만
              기다려주세요.
            </p>
          </div>
        )}

        {result && !loading && (
          <section className="result-section">
            <div className="result-header">
              <h2>생성된 튜브 대본</h2>
              <button onClick={handleCopy} className="btn-secondary copy-btn">
                📋 클립보드 복사
              </button>
            </div>
            <div className="result-content">
              <pre>{result}</pre>
            </div>
          </section>
        )}
      </main>
    </div>
  );
}

export default App;
