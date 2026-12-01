import Link from "next/link";

interface FooterProps {
  githubUrl: string;
  linkedinUrl: string;
  fullName: string;
}

export function Footer({ githubUrl, linkedinUrl, fullName }: FooterProps) {
  return (
    <footer
      className="footer_area"
      style={{
        padding: "80px 0 30px",
        background: "#050505",
        textAlign: "center",
        borderTop: "1px solid rgba(255, 255, 255, 0.05)",
        color: "#ffffff",
      }}
    >
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto">
          <h2
            style={{
              fontSize: "36px",
              fontWeight: 800,
              marginBottom: "20px",
              fontFamily: "var(--font-quicksand), sans-serif",
            }}
          >
            Ready to collaborate?
          </h2>
          <p
            style={{
              color: "#888888",
              fontSize: "16px",
              marginBottom: "40px",
            }}
          >
            Let&apos;s build scalable backend solutions and stunning web applications together.
          </p>

          <div
            className="footer_social"
            style={{
              marginBottom: "50px",
              display: "flex",
              justifyContent: "center",
              gap: "20px",
            }}
          >
            <a
              href={githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub Profile"
              className="text-white no-underline border border-white/10 px-[15px] py-[12px] rounded-full transition-all duration-300 hover:bg-[#00b894] hover:border-[#00b894]"
            >
              <i className="fa fa-github fa-lg" />
            </a>
            <a
              href={linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn Profile"
              className="text-white no-underline border border-white/10 px-[15px] py-[12px] rounded-full transition-all duration-300 hover:bg-[#00b894] hover:border-[#00b894]"
            >
              <i className="fa fa-linkedin fa-lg" />
            </a>
          </div>

          <div
            style={{
              height: "1px",
              background: "rgba(255,255,255,0.05)",
              width: "100%",
              marginBottom: "30px",
            }}
          />

          <div className="footer_bottom">
            <p
              style={{
                fontSize: "14px",
                color: "#666666",
                margin: 0,
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                gap: "10px",
              }}
            >
              <span>&copy; 2026 {fullName}. All rights reserved.</span>
              <Link
                href="/admin/login"
                title="Admin Login"
                style={{
                  width: "10px",
                  height: "10px",
                  borderRadius: "50%",
                  background: "rgba(255,255,255,0.05)",
                  display: "inline-block",
                }}
              />
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
