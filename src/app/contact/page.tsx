import { redirect } from "next/navigation";

// Old route — the redesigned site is a single-page experience.
export default function Page() {
  redirect("/#contact");
}
