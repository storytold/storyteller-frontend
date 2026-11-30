import { useLocation } from "react-router-dom";
import {
  GetWebsite,
  Website,
} from "@storyteller/components/src/env/GetWebsite";

export default function usePageLocation() {
  const location = useLocation();
  const pathname = location.pathname;

  // /legacy is a Storyteller-only landing page.
  const isStorytellerDomain = GetWebsite().website === Website.StorytellerAi;

  return {
    // Storyteller "/" is a standalone ArtCraft pointer page (no site chrome).
    isOnArtcraftLanding: isStorytellerDomain && pathname === "/",
    isOnLandingPage:
      pathname === "/" || (isStorytellerDomain && pathname === "/legacy"),
    isOnLoginPage: pathname.includes("/login"),
    isOnSignUpPage: pathname.includes("/signup"),
    isOnStudioPage: pathname.includes("/studio"),
    isOnBetaKeyRedeemPage: pathname.includes("/beta-key/redeem"),
    isOnWaitlistSuccessPage: pathname.includes("/waitlist-next-steps"),
    isOnCreatorOnboardingPage: pathname.includes("/creator-onboarding"),
    isOnWelcomePage: pathname === "/welcome",
    isOnTtsPage: pathname.includes("/tts"),
    isOnVcPage: pathname.includes("/voice-conversion"),
    isOnBetaForm: pathname.includes("/beta") && pathname.includes("/form"),
  };
}
