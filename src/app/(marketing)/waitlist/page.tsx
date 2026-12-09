import { redirect } from "next/navigation";

/** Old early-access URL: send people straight to the waitlist form on Home. */
export default function WaitlistRedirect() {
  redirect("/#join");
}
