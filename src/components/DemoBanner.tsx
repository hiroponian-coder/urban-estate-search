// ポートフォリオ用のデモサイトであることを、全ページの下端に常に表示する控えめな帯。
// 文言を変えたいときはここだけ直せばよい。
export default function DemoBanner() {
  return (
    <>
      {/* 帯の高さぶんの余白（フッターが帯に隠れないようにする） */}
      <div aria-hidden="true" style={{ height: 28 }} />
      <div
        role="note"
        style={{
          position: "fixed",
          left: 0,
          right: 0,
          bottom: 0,
          zIndex: 2147483000,
          height: 28,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "rgba(15,23,42,.88)",
          color: "#e2e8f0",
          fontSize: 11,
          letterSpacing: ".05em",
          pointerEvents: "none",
        }}
      >
        デモサイト（架空の店舗・企業です）
      </div>
    </>
  );
}
