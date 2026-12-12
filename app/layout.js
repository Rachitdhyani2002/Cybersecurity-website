import "./globals.css";
export const metadata = {
  title: "Cyber Academy — Cybersecurity, made understandable",
  description: "Free cybersecurity learning platform with simple explanations, diagrams, practical exercises, real-world examples and quizzes.",
};
export default function RootLayout({ children }) {
  return <html lang="en"><body>{children}</body></html>;
}
