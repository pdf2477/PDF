export const metadata = {
  title: "PDF Tools",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body
        style={{
          fontFamily: "Arial",
          maxWidth: "900px",
          margin: "0 auto",
          padding: "20px",
        }}
      >
        <nav>
          <a href="/">Home</a> |{" "}
          <a href="/merge-pdf">Merge PDF</a> |{" "}
          <a href="/split-pdf">Split PDF</a> |{" "}
          <a href="/image-to-pdf">Image to PDF</a>
        </nav>

        <hr />

        {children}
      </body>
    </html>
  );
}
