import { FooterContent } from "./FooterContent";
export async function RadioFooter() {
  "use cache";
  return <FooterContent year={new Date().getFullYear()} />;
}
