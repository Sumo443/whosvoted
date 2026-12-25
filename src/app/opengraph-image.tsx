import { ImageResponse } from "next/og";

export const contentType = "image/png";
export const size = { width: 1200, height: 630 };
export const alt = "WHO VOTED 衆議院の記名投票の記録";

export default function OGImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: 1200,
          height: 630,
          background: "#F7F5F0",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          fontFamily: '"Helvetica Neue", Arial, "Hiragino Sans", sans-serif',
        }}
      >
        {/* 横線 */}
        <div
          style={{
            width: 80,
            height: 4,
            background: "#1F4E8C",
            marginBottom: 40,
          }}
        />
        {/* タイトル */}
        <div
          style={{
            fontSize: 96,
            fontWeight: 400,
            color: "#1A1A1A",
            letterSpacing: "0.05em",
            display: "flex",
            gap: 12,
          }}
        >
          <span>WHO</span>
          <span style={{ color: "#1F4E8C" }}>VOTED</span>
        </div>
        {/* サブテキスト */}
        <div
          style={{
            fontSize: 28,
            color: "#4A4A47",
            marginTop: 24,
            letterSpacing: "0.1em",
          }}
        >
          だれが賛成した？ 反対した？
        </div>
        {/* 下部ライン */}
        <div
          style={{
            width: 80,
            height: 4,
            background: "#1F4E8C",
            marginTop: 40,
          }}
        />
      </div>
    ),
    {
      width: 1200,
      height: 630,
    }
  );
}
